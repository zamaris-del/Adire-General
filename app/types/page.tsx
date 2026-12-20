import { ADIRE_TYPES, SHOP } from "@/data/adire";
import Link from "next/link";

export default function TypesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-[#D4A017] font-black text-xs tracking-widest">KNOW YOUR ADIRE</div>
      <h1 className="text-3xl md:text-4xl font-black mt-1">Types of Adire</h1>
      <p className="text-black/60 mt-2 max-w-2xl">
        Not all Adire is the same. Eleko is painted. Oniko is tied. Alabere is stitched. Batik is wax.
        Learn before you buy — so you know what will last, and how to care for it.
      </p>

      <div className="grid gap-5 mt-7">
        {ADIRE_TYPES.map((t, i) => (
          <article key={t.id} id={t.id} className="bg-white rounded-[28px] p-5 md:p-7 card-shadow border border-black/5 scroll-mt-28">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-black text-[#1B2A6B] tracking-widest">TYPE {i + 1} • {t.meaning.toUpperCase()}</div>
                <h2 className="text-2xl md:text-3xl font-black mt-1">{t.yoruba}</h2>
              </div>
              <div className="bg-[#FFF9F0] border rounded-2xl px-3 py-2 text-center">
                <div className="text-[#D4A017] text-sm">{"★".repeat(t.durability)}{"☆".repeat(5 - t.durability)}</div>
                <div className="text-[11px] font-bold">Durability {t.durability}/5</div>
              </div>
            </div>

            <p className="mt-3 leading-relaxed text-black/80">{t.description}</p>

            <div className="grid md:grid-cols-3 gap-3 mt-4">
              <div className="bg-[#FFF9F0] rounded-2xl p-4">
                <div className="font-bold text-sm">How It Is Made</div>
                <p className="text-sm text-black/60 mt-1">{t.howMade}</p>
              </div>
              <div className="bg-[#FFF9F0] rounded-2xl p-4">
                <div className="font-bold text-sm">Look</div>
                <p className="text-sm text-black/60 mt-1">{t.look}</p>
                <div className="font-bold text-sm mt-3">Best For</div>
                <p className="text-sm text-black/60 mt-1">{t.bestFor}</p>
              </div>
              <div className="bg-[#FFF9F0] rounded-2xl p-4">
                <div className="font-bold text-sm">How Long It Lasts</div>
                <p className="text-sm text-black/60 mt-1">{t.durabilityText}</p>
                <div className="font-black mt-3">{t.price}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="font-bold text-sm mb-2">How To Care For It:</div>
              <ul className="grid md:grid-cols-2 gap-2">
                {t.care.map((c, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-black/70 bg-green-50 rounded-xl px-3 py-2">
                    <span className="text-green-700 font-black">✓</span> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              <a
                href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want to buy ${t.yoruba} (${t.price}). Is it available?`)}`}
                target="_blank"
                className="gold-btn px-5 py-2.5 rounded-full text-sm"
              >
                Buy {t.yoruba} →
              </a>
              <Link href="/care" className="border border-black/20 px-5 py-2.5 rounded-full text-sm font-bold">
                Full Care Guide
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
