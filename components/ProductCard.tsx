import Link from "next/link"; import {rupees} from "@/lib/money";
export default function ProductCard({p}:{p:any}){return <Link className="product" href={`/product/${p.slug}`}><img src={p.imageUrl||"/placeholder.svg"} alt={p.name}/><div className="product-info"><h3>{p.name}</h3><div className="muted">{p.category}</div><div className="price">{rupees(p.price)}</div></div></Link>}
