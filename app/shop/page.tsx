import { PRODUCTS, SHOP } from "@/data/adire";

export default function ShopPage(){
  return <div>
    {/* PREMIUM HERO — like entering a museum room */}
    <section className="eleko-grid text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 text-center">
        <span className="old-label">◆ THE ROYAL COLLECTION ◆</span>
        <h1 className="font-royal font-black text-[40px] md:text-[60px] leading-[0.95] mt-5">CLOTH THAT<br/><span className="text-[#E8C84A]">CARRIES HISTORY</span></h1>
        <p className="font-story text-[21px] max-w-2xl mx-auto mt-4 text-white/90">Every piece is tied, painted, or stitched by hand in Kemta. No two are ever the same. When you wear it, you wear a story.</p>
        <p className="font-story italic text-[#E8C84A] text-[19px] mt-3">“Each pattern has a name. Each name has a meaning.”</p>
      </div>
    </section>
    <div className="divider" />

    {/* TRUST BAR — like palace guards */}
    <div className="max-w-6xl mx-auto px-4 -mt-0 py-6 grid grid-cols-3 gap-3 text-center font-royal">
      <div className="teru-paper !shadow-none p-3"><div className="font-black text-[16px]">◆ HANDMADE</div><div className="text-[11px] tracking-widest text-black/60 mt-1">IN KEMTA, NOT FACTORY</div></div>
      <div className="teru-paper !shadow-none p-3"><div className="font-black text-[16px]">◆ ORIGINAL</div><div className="text-[11px] tracking-widest text-black/60 mt-1">FROM JOJOLOLA HOUSE</div></div>
      <div className="teru-paper !shadow-none p-3"><div className="font-black text-[16px]">◆ 5 YARDS</div><div className="text-[11px] tracking-widest text-black/60 mt-1">FULL WRAPPER</div></div>
    </div>

    {/* PRODUCTS — LIKE CLOTH LAID ON A TABLE */}
    <section className="max-w-6xl mx-auto px-4 pb-12">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((p, i)=>(
          <article key={p.id} className="bg-[#FFFDF5] border border-[#060D2E]/20 shadow-[0_18px_40px_rgba(6,13,46,0.15)] overflow-hidden">
            <div className="relative oniko-bg h-[240px] flex items-center justify-center">
              <span className="absolute top-3 left-3 bg-[#E8C84A] text-[#060D2E] font-royal font-black text-[11px] tracking-widest px-3 py-1.5 border border-[#060D2E]">{i===0 ? "◆ MOST LOVED" : p.type.toUpperCase()}</span>
              <span className="bg-[#FFFDF5] border-[3px] border-[#060D2E] px-5 py-3 font-royal font-black text-[22px] tracking-[0.1em] text-center leading-none">{p.type}<br/><span className="text-[10px] tracking-[0.3em] text-[#C9A227]">ADIRE • ABEOKUTA</span></span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start gap-2"><h2 className="font-royal font-black text-[22px] leading-tight">{p.name}</h2><span className="font-royal font-black text-[18px] whitespace-nowrap">₦{p.price.toLocaleString()}</span></div>
              <p className="font-story text-[18px] leading-snug text-black/70 mt-2">{p.description}</p>
              <div className="flex gap-2 mt-4">
                <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want to order ${p.name} — ₦${p.price}`)}`} target="_blank" className="btn-royal flex-1 text-center">Order This Cloth →</a>
                <a href={`/types`} className="btn-indigo !px-4 flex items-center">Story</a>
              </div>
              <p className="text-center text-[13px] font-royal tracking-widest text-black/50 mt-3">◆ HANDMADE IN KEMTA ◆</p>
            </div>
          </article>
        ))}
      </div>
      <div className="teru-paper p-6 mt-8 text-center">
        <h3 className="font-royal font-black text-[24px]">Do You Want A Custom Pattern?</h3>
        <p className="font-story text-[19px]">Tell us your name, your event, your story. We will paint it into cloth for you.</p>
        <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want a custom Adire pattern.")}`} target="_blank" className="btn-indigo mt-4 inline-block">Ask For Custom Cloth</a>
      </div>
    </section>
  </div>;
}
