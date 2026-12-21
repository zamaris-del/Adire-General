import Link from 'next/link'

export default function History() {
  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Full History of Adire</h1>
      <p className="text-gray-600 text-sm">From Kemta, Abeokuta — to the whole world.</p>

      <img src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=900" className="w-full h-[260px] object-cover rounded-2xl mt-4" alt="Adire" />
      <p className="text-[11px] text-gray-500 mt-1 text-center">Indigo dyeing in Abeokuta — a skill passed from mother to daughter.</p>

      {/* INTRO */}
      <div className="bg-white rounded-2xl p-4 shadow mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
        <h2 className="font-black text-lg text-black">What is Adire?</h2>
        <p><b>Adire</b> means <b>“to tie and dye”</b> in Yoruba — <i>adi</i> (to tie) + <i>re</i> (to dye).</p>
        <p>But Adire no be just tie and dye. Na hand-made cloth, dyed with indigo, with patterns wey get meaning. Every line, every circle, every symbol dey talk.</p>
        <p>Adire was born in <b>Abeokuta, Ogun State</b> — and the heart of Adire na <b>Kemta</b>.</p>
      </div>

      {/* TIMELINE */}
      <h2 className="font-black text-xl mt-6">Timeline — How Adire Grow</h2>

      <div className="space-y-4 mt-3">
        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#C9A227]">
          <p className="font-black text-[#0F1B4D]">1800s — Before Adire</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Long before Adire, Yoruba people don dey dye cloth with indigo for centuries. Indigo plant grow for Yorubaland. Women sabi make deep blue dye from indigo leaves, fermented for days inside big clay pots. Cloth for that time na mostly plain indigo, or simple tied patterns for kings and chiefs.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#0F1B4D]">
          <p className="font-black text-[#0F1B4D]">1830s — Egba Settle Abeokuta</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Egba people move to Abeokuta — “Under the Rock” — to escape war. They settle around Olumo Rock. Kemta become one of the main Egba towns. Women for Kemta carry their dyeing skill come with them. Abeokuta soil and water good for indigo.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#C9A227]">
          <p className="font-black text-[#0F1B4D]">Early 1900s — Adire Is Born in Kemta</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">For early 1900s, Kemta women invent wetin we now call Adire. Two big styles start:</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed"><b>1. Adire Oniko</b> — tie with raffia, dye, untie.<br/><b>2. Adire Eleko</b> — paint cassava paste (eko) with feather / stencil, dye, wash paste comot.</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Kemta Market become the centre. Traders from Lagos, Ibadan, Ghana, Sierra Leone dey come buy Adire for Kemta. Adire become money — women dey train their daughters, daughters train their own daughters.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#0F1B4D]">
          <p className="font-black text-[#0F1B4D]">1920s - 1950s — Adire Goes Big</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Adire blow. For 1920s-50s, na one of the biggest businesses for Abeokuta. Thousands of women dey dye for Kemta, Itoku, and around Olumo Rock.</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Patterns get names — <b>Olokun</b> (goddess of sea), <b>Olumo</b> (the rock), <b>Ibadan Dun</b> (Ibadan is sweet), <b>Jubilee</b>, <b>Sun and Moon</b>. Women dey use Adire to talk politics, love, proverbs, and daily life. If you sabi read Adire, you sabi read history.</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">British traders try bring machine-printed “Adire” — cheap copy. But real Kemta women fight am. Real Adire get back pattern same as front. Fake get white back.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#C9A227]">
          <p className="font-black text-[#0F1B4D]">1960s - 1980s — Hard Time + Comeback</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">After independence, cheap imported wax prints and machine prints enter Nigeria. Many young people leave dyeing go city work. Adire suffer small.</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">But Kemta mothers no gree make am die. They keep teaching. For 1970s-80s, designers start use Adire for fashion — dresses, shirts, agbada. Adire come back as “fashion”, no be just wrapper again.</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow border-l-4 border-[#0F1B4D]">
          <p className="font-black text-[#0F1B4D]">1990s - 2010s — Adire Goes Global</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">Adire enter Lagos fashion week, London, New York, Paris. Celebrities wear Adire. Designers mix Adire with denim, silk, ankara. <b>Adire Batik</b> (wax) and <b>Alabere</b> (sewn) become more popular for modern clothes.</p>
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">But problem come — many “Adire” for market na machine print from outside Nigeria, no be handmade for Kemta. Real makers dey lose money.</p>
        </div>

        <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 shadow">
          <p className="font-black text-[#C9A227]">Today — TAG: The Adire Gallery</p>
          <p className="text-sm text-white/90 mt-1 leading-relaxed">TAG was created for one reason: <b>Protect real Adire and real makers.</b></p>
          <p className="text-sm text-white/90 mt-1 leading-relaxed">We work direct with women for Kemta. No middleman wey go cheat them. When you buy from TAG, money go direct to the hands wey tie, paint, and dye the cloth.</p>
          <p className="text-sm text-white/90 mt-1 leading-relaxed">We also open our doors — you fit come Abeokuta, climb Olumo Rock, enter Kemta, sit down with makers, and see how Adire is made with your own eyes. That na why we do Tour ₦7,000.</p>
          <p className="text-sm text-white/90 mt-1 leading-relaxed">Adire no be just cloth. Na history. Na woman power. Na Abeokuta pride. And we go make sure e no die.</p>
        </div>
      </div>

      {/* MEANINGS */}
      <h2 className="font-black text-xl mt-6">What Patterns Mean</h2>
      <div className="bg-white rounded-2xl p-4 shadow mt-3 space-y-2 text-sm">
        <p><b>👑 Olokun —</b> Goddess of the sea. Wealth, beauty, power.</p>
        <p><b>🪨 Olumo —</b> The Rock. Protection, home, Abeokuta.</p>
        <p><b>☀️ Sun / Moon —</b> Life, time, new day.</p>
        <p><b>🦎 Lizard (Alangba) —</b> Patience, wisdom.</p>
        <p><b>🐦 Bird —</b> Freedom, message, good news.</p>
        <p><b>💍 Wedding patterns —</b> Love, family, blessing.</p>
      </div>

      {/* WHY KEMTA */}
      <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4">
        <h3 className="font-black">Why Kemta?</h3>
        <p className="text-sm text-gray-700 mt-1 leading-relaxed">Kemta na where Adire start. The water, the indigo, the hands, the knowledge — all dey here. You fit buy Adire anywhere, but only Kemta Adire get the original story inside am.</p>
      </div>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4 text-center">
        <h3 className="font-bold">Come See The History Live</h3>
        <p className="text-white/80 text-sm">Book a tour — Olumo Rock + Kemta dyeing pits.</p>
        <Link href="/visit" className="inline-block mt-3 bg-[#C9A227] text-black px-5 py-2 rounded-full text-sm font-bold">Book Tour ₦7,000 →</Link>
        <Link href="/shop" className="inline-block mt-3 ml-2 bg-white text-[#0F1B4D] px-5 py-2 rounded-full text-sm font-bold">Shop Original Adire</Link>
      </div>
    </div>
  )
}
