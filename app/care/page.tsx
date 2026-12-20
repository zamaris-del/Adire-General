import Link from "next/link";
import { CARE_RULES, ADIRE_TYPES, SHOP } from "@/data/adire";

export default function CarePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-[#D4A017] font-black text-xs tracking-widest">HOW TO CARE</div>
      <h1 className="text-3xl md:text-4xl font-black mt-1">How To Keep Your Adire Beautiful</h1>
      <p className="text-black/60 mt-2 max-w-2xl">
        Adire is hand-made. It is not machine print. If you wash it like Ankara, it will fade.
        If you wash it like this, it will last 5 to 10 years and become more beautiful.
      </p>

      {/* GOLDEN RULES */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {CARE_RULES.map((rule, i) => (
          <div key={i} className="bg-[#0A0A0A] text-white rounded-3xl p-5 flex gap-3">
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#D4A017] text-black font-black flex items-center justify-center">{i + 1}</div>
            <p className="font-semibold leading-relaxed">{rule}</p>
          </div>
        ))}
      </div>

      {/* STEP BY STEP */}
      <div className="bg-white rounded-[28px] p-5 md:p-7 card-shadow border border-black/5 mt-6">
        <h2 className="font-black text-xl">Wash Like This — Step By Step</h2>
        <div className="grid md:grid-cols-2 gap-4 mt-4 text-sm leading-relaxed">
          <div>
            <div className="font-bold">1. Before First Wash</div>
            <p className="text-black/60 mt-1">Do not wear a new Eleko in the rain. The indigo is still fresh. Wash it first, alone, in cold water.</p>
          </div>
          <div>
            <div className="font-bold">2. Wash</div>
            <p className="text-black/60 mt-1">Fill a bucket with cold water + small mild detergent. Turn inside out. Wash gently with your hands for 2 minutes. No scrubbing. No soaking more than 2 minutes.</p>
          </div>
          <div>
            <div className="font-bold">3. Rinse To Set Colour</div>
            <p className="text-black/60 mt-1">Final rinse: 1 tablespoon white vinegar in 1 gallon of water. This helps set the indigo. Rinse once, then clean water.</p>
          </div>
          <div>
            <div className="font-bold">4. Dry</div>
            <p className="text-black/60 mt-1">Do not wring. Press water out with a towel. Dry in shade, not direct sun. Sun fades indigo fast. Do not use dryer.</p>
          </div>
          <div>
            <div className="font-bold">5. Iron</div>
            <p className="text-black/60 mt-1">Iron on reverse side, low heat. For Batik, use a pressing cloth. No direct iron on pattern.</p>
          </div>
          <div>
            <div className="font-bold">6. What Is Normal?</div>
            <p className="text-black/60 mt-1">Blue water in first 4 to 5 washes is NORMAL. That is excess indigo leaving. It does not mean your Adire is fake. After 5 washes, the water will be clear.</p>
          </div>
        </div>
      </div>

      {/* BY TYPE */}
      <h2 className="font-black text-2xl mt-8">Care By Type</h2>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {ADIRE_TYPES.map((t) => (
          <div key={t.id} className="bg-white rounded-3xl p-5 card-shadow border border-black/5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-black">{t.yoruba}</h3>
                <p className="text-xs text-[#1B2A6B] font-bold">{t.meaning}</p>
              </div>
              <span className="text-xs bg-[#FFF3C4] px-2 py-1 rounded-full font-bold">{t.durabilityText}</span>
            </div>
            <ul className="mt-3 grid gap-1.5">
              {t.care.slice(0, 3).map((c, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-black/70"><span className="text-green-700 font-black">✓</span>{c}</li>
              ))}
            </ul>
            <Link href={`/types#${t.id}`} className="text-sm font-bold text-[#1B2A6B] mt-3 inline-block">See Full Care →</Link>
          </div>
        ))}
      </div>

      {/* WARNING */}
      <div className="bg-red-50 border border-red-200 rounded-[28px] p-5 mt-6">
        <h2 className="font-black text-lg text-red-800">⛔ Never Do This</h2>
        <ul className="grid md:grid-cols-2 gap-2 mt-2 text-sm text-red-900/80">
          <li>✕ Never machine wash</li>
          <li>✕ Never use bleach or bar soap</li>
          <li>✕ Never use hot water</li>
          <li>✕ Never soak overnight</li>
          <li>✕ Never dry in direct sun</li>
          <li>✕ Never wring hard</li>
        </ul>
      </div>

      <div className="text-center mt-8">
        <p className="text-black/60 text-sm">Still confused? Send us a photo of your Adire on WhatsApp. We will tell you how to wash it.</p>
        <a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I need help to wash my Adire. Please help me.")}`} target="_blank" className="gold-btn inline-block px-6 py-3 rounded-full text-sm mt-3">Ask On WhatsApp →</a>
      </div>
    </div>
  );
}
