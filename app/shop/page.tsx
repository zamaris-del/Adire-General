import { PRODUCTS, SHOP } from "@/data/adire";

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-[#D4A017] font-black text-xs tracking-widest">SHOP ADIRE</div>
      <h1 className="text-3xl md:text-4xl font-black mt-1">Shop Adire</h1>
      <p className="text-black/60 mt-2 max-w-xl">
        All pieces are hand-made in Kemta, Itoku. Tap <b>Buy on WhatsApp</b> to order. We confirm colour, yard, and delivery before you pay.
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold">All</span>
        <span className="bg-white border px-4 py-2 rounded-full text-sm font-bold">Eleko</span>
        <span className="bg-white border px-4 py-2 rounded-full text-sm font-bold">Oniko</span>
        <span className="bg-white border px-4 py-2 rounded-full text-sm font-bold">Alabere</span>
        <span className="bg-white border px-4 py-2 rounded-full text-sm font-bold">Batik</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-6">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl overflow-hidden card-shadow border border-black/5">
            <div className="h-36 md:h-48 bg-[#1B2A6B] adire-dot-pattern flex items-center justify-center relative">
              <span className="absolute top-2 left-2 bg-[#D4A017] text-[10px] font-black px-2 py-1 rounded-full">{p.tag}</span>
              <span className="text-white font-black text-5xl">A</span>
            </div>
            <div className="p-3 md:p-4">
              <div className="text-[11px] font-bold text-[#1B2A6B]">{p.type}</div>
              <h3 className="font-bold text-sm md:text-base leading-tight">{p.name}</h3>
              <p className="text-xs text-black/50 mt-1">{p.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="font-black">{p.priceText}</div>
                <span className="text-[11px] bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold">In Stock</span>
              </div>
              <a
                href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want to buy: ${p.name} - ${p.priceText}. How many yards are available?`)}`}
                target="_blank"
                className="gold-btn block text-center py-2.5 rounded-full text-sm mt-3"
              >
                Buy on WhatsApp →
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#FFF3C4] rounded-3xl p-5 mt-8">
        <h2 className="font-black text-lg">Do you want a custom order?</h2>
        <p className="text-sm text-black/70 mt-1">
          Aso-Ebi, Owambe, Agbada, Bubu, Corporate wear. Tell us your colour, your yard, your date. We will make it for you in Kemta.
        </p>
        <a
          href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want a custom Adire order for Aso-Ebi / Owambe. Please help me.")}`}
          target="_blank"
          className="ink-btn inline-block px-6 py-3 rounded-full text-sm mt-3"
        >
          Order Custom Adire →
        </a>
      </div>
    </div>
  );
}
