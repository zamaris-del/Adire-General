import Link from 'next/link'

export default function History() {
  return (
    <div className="space-y-4 mt-4">
      {/* TOP */}
      <div className="relative rounded-[22px] overflow-hidden bg-[#0F1B4D] text-white">
        <img src="/history/history1.jpg" alt="History of Adire" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="relative p-5 pt-32">
          <span className="bg-[#C9A227] text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full">OUR HISTORY • SINCE 1800s</span>
          <h1 className="text-[36px] font-black leading-[1.05] mt-3">The Full Story<br />Of Adire.</h1>
          <p className="text-white/90 mt-2 max-w-md">How a cloth made by women in Abeokuta became a symbol of Africa to the whole world.</p>
        </div>
      </div>

      {/* INTRO */}
      <div className="bg-white rounded-2xl p-5 shadow">
        <h2 className="font-black text-2xl text-[#0F1B4D]">Adire Was Not Just Fashion. It Was Power.</h2>
        <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
          Before Nigeria had a name, before Lagos became Lagos, the women of Abeokuta were already making Adire.
        </p>
        <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
          Adire means <b>"tie and dye"</b> in Yoruba — <b>Adi</b> means to tie, <b>Re</b> means to dye. But it is more than that. It is a language. Every pattern has a meaning. Every colour has a story. Every cloth carries the hand of the woman who made it.
        </p>
        <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
          This is the full history — from the first indigo pits in Abeokuta, to the markets of Itoku and Kemta, to the world stage, to today at The Adire General.
        </p>
      </div>

      {/* 1800s - BEGINNING */}
      <div className="bg-white rounded-2xl overflow-hidden shadow">
        <img src="/history/history2.jpg" alt="Early Adire makers" className="w-full h-[280px] object-cover" />
        <div className="p-5">
          <span className="bg-[#0F1B4D] text-white text-[11px] font-bold px-3 py-1 rounded-full">1800s — THE BEGINNING</span>
          <h3 className="font-black text-xl mt-3">It Started in Abeokuta, With Egba Women</h3>
          <p className="text-[15px] text-gray-700 mt-2 leading-relaxed">
            In the early 1800s, after the Egba people settled in Abeokuta under Olumo Rock, the women started a new craft. They were already expert weavers of Aso-Oke, but they wanted something different — something colourful, something bold.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            They discovered indigo — a deep blue plant that grows in the area. They dug deep pits in the ground, mixed the leaves with ash and fermented it for days until it became a rich, dark blue dye. This was not easy work. The pits had to be cared for like a living thing.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            The first Adire was called <b>Adire Eleko</b> — made by painting cassava paste (eko) on white cloth with chicken feathers, then dipping it in indigo. When the paste was washed off, beautiful white patterns appeared on blue. No two clothes were ever the same.
          </p>
          <div className="bg-[#FFF8E1] p-4 rounded-xl mt-4">
            <p className="text-sm font-bold">Did You Know?</p>
            <p className="text-sm text-gray-600 mt-1">In those days, only women made Adire. It was women's wealth. A woman who knew how to dye well could build a house, send her children to school, and become a leader in her community.</p>
          </div>
        </div>
      </div>

      {/* 1900s - ITOKU MARKET */}
      <div className="bg-white rounded-2xl overflow-hidden shadow">
        <img src="/history/history3.jpg" alt="Itoku Market" className="w-full h-[280px] object-cover" />
        <div className="p-5">
          <span className="bg-[#C9A227] text-black text-[11px] font-bold px-3 py-1 rounded-full">1900s — ITOKU BECOMES THE CENTRE</span>
          <h3 className="font-black text-xl mt-3">Itoku Market: The Home of Adire</h3>
          <p className="text-[15px] text-gray-700 mt-2 leading-relaxed">
            By the early 1900s, Itoku in Abeokuta had become the centre of Adire in all of West Africa. Traders came from Lagos, Ibadan, Onitsha, Ghana, and even Sierra Leone to buy Adire.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            Kemta, just beside Itoku, became the workshop area — where the dye pits were. If you walked through Kemta in those days, your feet would be blue. The whole air smelled of indigo.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            Two new styles were born in this period:
          </p>
          <ul className="text-[15px] text-gray-700 mt-2 space-y-2">
            <li><b>1. Adire Oniko:</b> Made by tying the cloth with raffia, then dyeing it. When untied, it forms circles and beautiful patterns.</li>
            <li><b>2. Adire Alabere:</b> Made by stitching patterns with needle and thread, then dyeing. This gives fine, detailed designs.</li>
          </ul>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            The great women dyers of Abeokuta — like Madam Efunroye Tinubu, and later the famous Iyalodes — became powerful businesswomen. They controlled the indigo trade. They employed hundreds of women. Adire was not just cloth. It was an economy.
          </p>
        </div>
      </div>

      {/* 1930s - 1960s - CHALLENGE */}
      <div className="bg-[#0F1B4D] text-white rounded-2xl p-5">
        <h3 className="font-black text-xl">1930s - 1960s: The Hard Time</h3>
        <p className="text-[15px] text-white/85 mt-2 leading-relaxed">
          When the British came, they brought cheap European printed cloth. They also brought synthetic dyes. Many people stopped buying handmade Adire because machine cloth was cheaper.
        </p>
        <p className="text-[15px] text-white/85 mt-3 leading-relaxed">
          But the women of Abeokuta refused to stop. They adapted. They started using new colours — not just indigo blue, but red, green, yellow, purple. They started making Adire for school uniforms, for church, for weddings. They kept the craft alive when many thought it would die.
        </p>
        <p className="text-[15px] text-white/85 mt-3 leading-relaxed">
          After Nigeria's independence in 1960, Adire became a symbol of pride. To wear Adire meant: "I am African. I am proud. I am original."
        </p>
      </div>

      {/* 1970s - TODAY */}
      <div className="bg-white rounded-2xl overflow-hidden shadow">
        <img src="/history/history4.jpg" alt="Modern Adire" className="w-full h-[280px] object-cover" />
        <div className="p-5">
          <span className="bg-[#0F1B4D] text-white text-[11px] font-bold px-3 py-1 rounded-full">1970s - TODAY — ADIRE GOES GLOBAL</span>
          <h3 className="font-black text-xl mt-3">From Abeokuta To The World</h3>
          <p className="text-[15px] text-gray-700 mt-2 leading-relaxed">
            From the 1970s, fashion designers in Lagos started using Adire for modern clothes — dresses, shirts, bags, shoes. Musicians like Fela Kuti wore Adire on stage. Nollywood stars wore it on screen.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            Soon, the world noticed. Adire appeared in London Fashion Week, in New York, in Paris. Beyoncé, Rihanna, and many African stars have worn Adire-inspired designs. But the original is still made by hand in Kemta, Abeokuta — where it all started.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            Today, Adire is used for everything: Agbada, Bubu, Two-piece sets, Bags, Headwraps, Home decoration, and even wedding Aso-Ebi. It has gone from a village craft to a global fashion movement — but it has never lost its soul.
          </p>
        </div>
      </div>

      {/* TIMELINE */}
      <div className="bg-white rounded-2xl p-5 shadow">
        <h3 className="font-black text-xl">Quick Timeline</h3>
        <div className="space-y-3 mt-4 text-sm">
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">1800s</b><span>Egba women start Adire in Abeokuta with indigo pits.</span></div>
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">1900s</b><span>Itoku Market becomes West Africa's Adire capital. Oniko and Alabere are born.</span></div>
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">1930s</b><span>European prints challenge Adire. Women adapt with new colours.</span></div>
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">1960</b><span>Nigeria independence — Adire becomes national pride.</span></div>
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">1980s</b><span>Designers take Adire to fashion runways.</span></div>
          <div className="flex gap-3"><b className="text-[#0F1B4D] w-16 shrink-0">Today</b><span>The Adire General continues the work in Kemta — handmade, original, worldwide.</span></div>
        </div>
      </div>

      {/* TAG CONTINUES */}
      <div className="bg-white rounded-2xl overflow-hidden shadow">
        <img src="/history/history5.jpg" alt="TAG Workshop" className="w-full h-[280px] object-cover" />
        <div className="p-5">
          <h3 className="font-black text-xl text-[#0F1B4D]">Our Part In The Story — The Adire General</h3>
          <p className="text-[15px] text-gray-700 mt-2 leading-relaxed">
            We are from Kemta. We grew up seeing our mothers and grandmothers with blue hands. We grew up smelling indigo. We grew up in Itoku market.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            When we started The Adire General, our promise was simple: <b>We will not let Adire become fake.</b> We will keep making it the original way — by hand, with real indigo, in Abeokuta.
          </p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
            Every time you buy from us, you are not just buying cloth. You are keeping a 200-year-old history alive. You are supporting the women and artisans of Kemta. You are wearing history.
          </p>
        </div>
      </div>

      {/* FINAL IMAGE + CTA */}
      <div className="relative rounded-2xl overflow-hidden">
        <img src="/history/history6.jpg" alt="Adire Today" className="w-full h-[300px] object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-5 text-white">
          <h3 className="font-black text-2xl">You Are Part Of This History Now.</h3>
          <p className="text-sm text-white/80 mt-1">Wear it. Tell the story. Pass it on.</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <Link href="/shop" className="bg-[#C9A227] text-black px-5 py-3 rounded-full font-bold text-sm">Shop Original Adire →</Link>
            <Link href="/visit" className="bg-white text-[#0F1B4D] px-5 py-3 rounded-full font-bold text-sm">Visit Us — ₦5,000 Tour</Link>
          </div>
        </div>
      </div>

      <div className="bg-[#FFF8E1] rounded-2xl p-5 text-center">
        <p className="font-bold">Visit Our Shops in Kemta, Itoku, Abeokuta</p>
        <p className="text-sm text-gray-600 mt-1">Shop A: Adire Mall Bridge, Kemta Adire Market, Itoku, Abeokuta.<br />Shop B: Chief Mrs. Miniyat Jojolola House, Better Life, Kemta, Itoku, Abeokuta.</p>
      </div>
    </div>
  )
}
