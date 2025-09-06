'use client';
import Link from "next/link";
import { useCart } from "./Providers";

export default function Navbar() {
  const items = useCart(s => s.items);
  const count = items.reduce((a, i) => a + i.qty, 0);
  return (
    <header className="border-b border-white/10 sticky top-0 z-50 bg-[hsl(var(--bg))]/80 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-bold text-xl">Electro<span className="text-[hsl(var(--accent))]">X</span></Link>
        <div className="flex items-center gap-3">
          <Link href="/" className="hover:opacity-80">Ürünler</Link>
          <Link href="/checkout" className="relative btn">
            Sepet
            <span className="ml-2 badge">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
