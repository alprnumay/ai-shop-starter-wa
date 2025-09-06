import data from "@/lib/products.json";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const phone = "905453454885"; // WhatsApp hedef numara
  return (
    <div className="space-y-8">
      <section className="card p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold">Yeni Nesil Elektronik Mağazan</h1>
          <p className="mt-2 opacity-80">Hızlı, modern ve ücretsiz katmanlarla yayınlanan e-ticaret vitrini.</p>
          <div className="mt-4 flex gap-3">
            <a href="#urunler" className="btn">Ürünleri Gör</a>
            <a href={`https://wa.me/${phone}?text=Merhaba%2C%20siteyi%20inceledim.`} className="px-4 py-2 rounded-2xl border border-white/20" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="flex-1 text-sm opacity-80">
          <ul className="grid grid-cols-2 gap-3">
            <li className="card p-3">⚡ Hızlı vitrİN</li>
            <li className="card p-3">🛒 Sepet</li>
            <li className="card p-3">📱 Mobil uyumlu</li>
            <li className="card p-3">🧾 WhatsApp sipariş</li>
          </ul>
        </div>
      </section>

      <section id="urunler" className="space-y-4">
        <h2 className="text-2xl font-semibold">Öne Çıkan Ürünler</h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map(p => (
            <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} image={p.image} />
          ))}
        </div>
      </section>
    </div>
  );
}
