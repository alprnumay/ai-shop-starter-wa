'use client';
import Image from "next/image";
import { useCart } from "@/components/Providers";

export default function CheckoutPage() {
  const phone = "905453454885"; // WhatsApp hedef numara
  const { items, setQty, remove, clear } = useCart();
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);
  const msg = encodeURIComponent(
    "Merhaba, sipariş vermek istiyorum:\n" +
    items.map(i => `• ${i.title} x${i.qty} = ${(i.price*i.qty).toLocaleString('tr-TR')}₺`).join("\n") +
    `\nToplam: ${total.toLocaleString('tr-TR')}₺`
  );
  const wa = `https://wa.me/${phone}?text=${msg}`;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Sepet</h1>
      {items.length === 0 ? <p>Sepetiniz boş.</p> : (
        <div className="grid gap-4">
          {items.map(i => (
            <div key={i.id} className="card p-3 flex items-center gap-3">
              <div className="relative w-20 h-16">
                <Image src={i.image} alt={i.title} fill className="object-cover rounded-lg" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{i.title}</div>
                <div className="text-sm opacity-80">{i.price.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 border border-white/20 rounded-lg" onClick={() => setQty(i.id, Math.max(1, i.qty - 1))}>-</button>
                <span>{i.qty}</span>
                <button className="px-3 py-2 border border-white/20 rounded-lg" onClick={() => setQty(i.id, i.qty + 1)}>+</button>
              </div>
              <button className="px-3 py-2 border border-white/20 rounded-lg" onClick={() => remove(i.id)}>Sil</button>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <div className="text-lg">Toplam: <b>{total.toLocaleString('tr-TR')} ₺</b></div>
            <div className="flex gap-3">
              <button className="px-4 py-2 rounded-xl border border-white/20" onClick={clear}>Temizle</button>
              <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp ile Sipariş</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
