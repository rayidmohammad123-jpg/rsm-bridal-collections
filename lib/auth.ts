import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || "dev-only-change-this-secret-123456789");
export async function createSession(adminId: string) {
  const token = await new SignJWT({ adminId }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret);
  (await cookies()).set("rsm_admin", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function getAdminId() {
  const token = (await cookies()).get("rsm_admin")?.value;
  if (!token) return null;
  try { const { payload } = await jwtVerify(token, secret); return String(payload.adminId || "") || null; } catch { return null; }
}
export async function requireAdmin() {
  const id = await getAdminId();
  if (!id) throw new Error("UNAUTHORIZED");
  return id;
}
export async function clearSession() { (await cookies()).delete("rsm_admin"); }
