'use client';
import Image from "next/image";
import { useCart } from "./Providers";

type Props = { id: string; title: string; price: number; image: string; };

export default function ProductCard({ id, title, price, image }: Props) {
  const add = useCart(s => s.add);
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[4/3] relative">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-semibold">{title}</h3>
        <p className="opacity-80">{price.toLocaleString('tr-TR')} ₺</p>
        <button className="btn w-full" onClick={() => add({ id, title, price, image, qty: 1 })}>
          Sepete Ekle
        </button>
      </div>
    </div>
  );
}
