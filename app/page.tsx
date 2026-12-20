import Link from "next/link";
import { SHOPS, ADIRE_TYPES, PRODUCTS, SHOP } from "@/data/adire";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-[#0A0A0A] text-white relative overflow-hidden">
        <div className="absolute inset-0 adire-dot-pattern opacity-60" />
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 relative">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1 text-[11px] font-bold tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#D4A017]" />
            FROM JOJOLOLA HOUSE • KEMTA, ITOKU, ABEOKUTA
          </div>

          <h1 className="text-[42px] leading-[1.02] md:text-[72px] font-black mt-5 max-w-3xl">
            Everything Adire,
            <br />
            <span className="text-[#D4A017]">In One Place.</span>
          </h1>

          <p className="text-white/80 text-base md:text-lg mt-4 max-w-xl leading-relaxed">
            E n le! Welcome home. We are in the house where Adire was born.
            Eleko, Oniko, Alabere, Batik — hand-made by the women of Kemta.
            <span className="text-white font-semibold"> Owo obinrin ni Adire wa.</span>
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/shop" className="gold-btn px-6 py-3 rounded-full text-sm md:text-base">
              Shop Adire Now →
            </Link>
            <Link
              href="/history"
              className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm md:text-base"
            >
              Our Story
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-10 max-w-xl">
            <div className="bg-white/10 rounded-2xl p-3">
              <div className="font-black text-xl md:text-2xl">200+</div>
              <div className="text-[11px] text-white/70">Years of History</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <div className="font-black text-xl md:text-2xl">2,500+</div>
              <div className="text-[11px] text-white/70">Women & Men in Itoku</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-3">
              <div className="font-black text-xl md:text-2xl">25×</div>
              <div className="text-[11px] text-white/70">Dipped in Indigo</div>
            </div>
          </div>
        </div>
      </section>
      <div className="adire-rainbow" />

      {/* 2 SHOPS */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[#D4A017] font-black text-xs tracking-widest">VISIT US</div>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Two Shops. One Family.</h2>
          </div>
          <Link href="/visit" className="text-sm font-bold text-[#1B2A6B] underline">See Both →</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-5">
          {SHOPS.map((s) => (
            <div key={s.id} className="bg-white rounded-3xl p-5 card-shadow border border-black/5">
              <span className="inline-block bg-[#FFF3C4] text-[#7A5A00] text-[11px] font-black px-3 py-1 rounded-full">
                {s.badge}
              </span>
              <h3 className="font-black text-lg mt-3">{s.name}</h3>
              <p className="text-sm text-black/60 mt-1">{s.address}</p>
              <p className="text-sm mt-2 leading-relaxed">{s.description}</p>
              <div className="flex gap-2 mt-4">
                <a href={s.mapLink} target="_blank" className="ink-btn px-4 py-2 rounded-full text-sm">Get Directions →</a>
                <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="border border-black/20 px-4 py-2 rounded-full text-sm font-bold">WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TYPES */}
      <section className="bg-white py-10 adire-dot-dark">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-[#D4A017] font-black text-xs tracking-widest">KNOW YOUR ADIRE</div>
          <h2 className="text-2xl md:text-3xl font-black mt-1">4 Types. 4 Different Stories.</h2>
          <p className="text-black/60 text-sm mt-1">Not all Adire is the same. Learn before you buy.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {ADIRE_TYPES.map((t) => (
              <Link key={t.id} href={`/types#${t.id}`} className="bg-[#FFF9F0] rounded-3xl p-5 border border-black/5 hover:shadow-lg transition">
                <div className="text-3xl">✦</div>
                <h3 className="font-black mt-2">{t.yoruba}</h3>
                <p className="text-xs font-bold text-[#1B2A6B]">{t.meaning}</p>
                <p className="text-sm text-black/60 mt-2 leading-relaxed line-clamp-3">{t.description}</p>
                <div className="mt-3 flex items-center gap-1 text-xs">
                  <span>Durability:</span>
                  <span className="text-[#D4A017]">{"★".repeat(t.durability)}{"☆".repeat(5 - t.durability)}</span>
                </div>
                <div className="text-sm font-bold text-[#1B2A6B] mt-3">Learn More →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[#D4A017] font-black text-xs tracking-widest">SHOP</div>
            <h2 className="text-2xl md:text-3xl font-black mt-1">Best Sellers This Week</h2>
          </div>
          <Link href="/shop" className="text-sm font-bold text-[#1B2A6B] underline">See All →</Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="bg-white rounded-3xl overflow-hidden card-shadow border border-black/5">
              <div className="h-32 md:h-40 bg-[#1B2A6B] adire-dot-pattern flex items-center justify-center relative">
                <span className="absolute top-2 left-2 bg-[#D4A017] text-[10px] font-black px-2 py-1 rounded-full">{p.tag}</span>
                <span className="text-white font-black text-4xl">A</span>
              </div>
              <div className="p-3 md:p-4">
                <div className="text-[11px] font-bold text-[#1B2A6B]">{p.type}</div>
                <h3 className="font-bold text-sm md:text-base leading-tight">{p.name}</h3>
                <p className="text-xs text-black/50 mt-1 line-clamp-2">{p.description}</p>
                <div className="font-black mt-2">{p.priceText}</div>
                <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want to buy: ${p.name} (${p.priceText})`)}`} target="_blank" className="gold-btn block text-center py-2 rounded-full text-sm mt-3">Buy on WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HERITAGE CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-[#1B2A6B] text-white rounded-[28px] p-6 md:p-10 adire-dot-pattern relative overflow-hidden">
          <div className="relative">
            <div className="text-[#D4A017] font-black text-xs tracking-widest">JOJOLOLA HOUSE</div>
            <h2 className="text-2xl md:text-4xl font-black mt-2 max-w-2xl leading-tight">
              You are not just buying cloth. You are entering history.
            </h2>
            <p className="text-white/80 mt-3 max-w-xl text-sm md:text-base">
              Come and see the house where Adire was born. Take a tour, meet the makers, hear the story from the family.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <Link href="/history" className="gold-btn px-6 py-3 rounded-full text-sm">Read Our History →</Link>
              <Link href="/visit" className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm">Plan Your Visit</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
