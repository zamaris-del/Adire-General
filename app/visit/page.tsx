import { SHOPS, SHOP } from "@/data/adire";

export default function VisitPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-[#D4A017] font-black text-xs tracking-widest">VISIT US • ITOKU, ABEOKUTA</div>
      <h1 className="text-3xl md:text-4xl font-black mt-1">Visit Our Two Shops</h1>
      <p className="text-black/60 mt-2 max-w-2xl">
        E n le! Welcome home. We have two shops in Itoku, 5 minutes apart.
        Shop A is for quick buying. Shop B is for history, tour, and premium pieces.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {SHOPS.map((s) => (
          <div key={s.id} className="bg-white rounded-[28px] overflow-hidden card-shadow border border-black/5">
            <div className="bg-[#1B2A6B] text-white p-5 adire-dot-pattern">
              <span className="inline-block bg-[#D4A017] text-black text-[11px] font-black px-3 py-1 rounded-full">{s.badge}</span>
              <h2 className="font-black text-xl mt-3 leading-tight">{s.name}</h2>
              <p className="text-white/80 text-sm mt-1">{s.address}</p>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-black/70">{s.description}</p>
              <div className="text-sm mt-3 space-y-1">
                <p><b>Hours:</b> {SHOP.hours}</p>
                <p><b>Phone / WhatsApp:</b> {SHOP.phone}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <a href={s.mapLink} target="_blank" className="ink-btn px-5 py-2.5 rounded-full text-sm">Get Directions →</a>
                <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want to visit ${s.name}. Please send me directions.`)}`} target="_blank" className="gold-btn px-5 py-2.5 rounded-full text-sm">WhatsApp For Directions</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TOUR */}
      <div className="bg-[#0A0A0A] text-white rounded-[28px] p-6 md:p-8 mt-6 relative overflow-hidden">
        <div className="absolute inset-0 adire-dot-pattern opacity-50" />
        <div className="relative">
          <div className="text-[#D4A017] font-black text-xs tracking-widest">JOJOLOLA HOUSE TOUR</div>
          <h2 className="text-2xl md:text-3xl font-black mt-2">Come And See Where Adire Was Born</h2>
          <p className="text-white/80 mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
            A 30-minute tour at Jojolola House. See the indigo pit, hear the story from the family,
            meet the makers, and see how Eleko is painted. Perfect for school groups, tourists, and families.
          </p>
          <div className="grid grid-cols-3 gap-3 mt-5 max-w-lg text-center">
            <div className="bg-white/10 rounded-2xl p-3"><div className="font-black">30 min</div><div className="text-[11px] text-white/70">Tour</div></div>
            <div className="bg-white/10 rounded-2xl p-3"><div className="font-black">2 Shops</div><div className="text-[11px] text-white/70">5 min apart</div></div>
            <div className="bg-white/10 rounded-2xl p-3"><div className="font-black">Free</div><div className="text-[11px] text-white/70">To Visit</div></div>
          </div>
          <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want to book a Jojolola House tour. How many people? When?")}`} target="_blank" className="gold-btn inline-block px-6 py-3 rounded-full text-sm mt-5">Book A Tour →</a>
        </div>
      </div>

      {/* HOW TO FIND US */}
      <div className="bg-white rounded-[28px] p-5 md:p-6 card-shadow border border-black/5 mt-6">
        <h2 className="font-black text-xl">How To Find Us From Anywhere</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-3 text-sm leading-relaxed">
          <div><b>From Lagos:</b><br /><span className="text-black/60">Lagos → Abeokuta Expressway → Kemta / Itoku Junction → Adire Mall Bridge. About 1 hour 30 minutes.</span></div>
          <div><b>From Ibadan:</b><br /><span className="text-black/60">Ibadan → Abeokuta Road → Itoku. About 1 hour.</span></div>
          <div><b>Inside Abeokuta:</b><br /><span className="text-black/60">Tell any Keke / Okada: &quot;Kemta, Itoku, Adire Mall Bridge&quot; or &quot;Jojolola House, Better Life&quot;. Everyone knows it.</span></div>
        </div>
      </div>
    </div>
  );
}
