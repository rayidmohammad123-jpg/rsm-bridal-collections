"use client";
import { useState } from "react";

export default function HomepageEditor({ content }: any) {
  const [v, setV] = useState({
    headline: content?.headline || "Celebrate every beautiful moment",
    subheading: content?.subheading || "Discover thoughtfully curated bridal and designer collections.",
    heroImage: content?.heroImage || "",
    shopName: content?.shopName || "RSM Bridal Collections",
    shopAddress: content?.shopAddress || "D.No. 9-6-39/2, Kasba Bazar, Khammam, Telangana 507001",
    phone1: content?.phone1 || "6281326144",
    phone2: content?.phone2 || "9963505772",
    whatsappNumber: content?.whatsappNumber || "916281326144",
    aboutText: content?.aboutText || "",
    storeTimings: content?.storeTimings || "",
    instagramUrl: content?.instagramUrl || "",
    facebookUrl: content?.facebookUrl || ""
  });

  const [msg, setMsg] = useState("");

  function field(k: string, label: string, area = false) {
    return (
      <label>
        {label}
        {area ? (
          <textarea
            value={(v as any)[k]}
            onChange={e => setV({ ...v, [k]: e.target.value })}
          ></textarea>
        ) : (
          <input
            value={(v as any)[k]}
            onChange={e => setV({ ...v, [k]: e.target.value })}
          />
        )}
      </label>
    );
  }

  return (
    <form
      className="form panel"
      onSubmit={async e => {
        e.preventDefault();
        const r = await fetch("/api/admin/homepage", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(v)
        });
        setMsg(r.ok ? "Shop settings saved" : "Could not save settings");
      }}
    >
      {field("shopName", "Shop name")}
      {field("shopAddress", "Shop address", true)}

      <div className="two">
        {field("phone1", "Contact number 1")}
        {field("phone2", "Contact number 2")}
      </div>

      {field("whatsappNumber", "WhatsApp number (country code + number, digits only)")}
      {field("headline", "Homepage headline")}
      {field("subheading", "Homepage description", true)}
      {field("heroImage", "Banner image URL")}
      {field("aboutText", "About the shop", true)}
      {field("storeTimings", "Store timings")}

      <div className="two">
        {field("instagramUrl", "Instagram URL")}
        {field("facebookUrl", "Facebook URL")}
      </div>

      <button>Save shop settings</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}
