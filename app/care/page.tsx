import Link from 'next/link'

const HISTORY_BG = '/history/history3.jpg'

const cares = [
  {
    title: '1. Wash With Cold Water Only',
    how: 'Use cold water and a small amount of mild soap. Wash by hand and squeeze gently. Do not soak for long. Maximum 10 to 15 minutes.',
    why: 'Indigo dye sits on top of cotton. Hot water opens the cotton and pulls the dye out quickly.',
    ifNot: 'Your colour will fade fast. Your deep blue will turn pale grey-blue after 2 to 3 washes. The pattern will look washed out and old.',
    icon: '💧'
  },
  {
    title: '2. Always Wash Inside Out',
    how: 'Turn the Adire inside out before you put it in water. Wash the inside. Do not rub the patterned side hard.',
    why: 'The pattern is on the outside. Rubbing it directly removes the dye and the paste lines.',
    ifNot: 'The pattern will peel or blur. Eleko lines will break. After a few washes, you will not see the design again.',
    icon: '🔄'
  },
  {
    title: '3. No Bleach, No Strong Soap, No Machine',
    how: 'Never use bleach, hypo, strong detergent, or harsh soap. Never put it in a washing machine. Hand wash only.',
    why: 'Bleach is a chemical that kills indigo. A machine twists and rubs the cloth too hard for handmade dye.',
    ifNot: 'Bleach will eat the colour. You will see white patches and yellow stains. A machine can tear the cloth and spoil tie-dye circles. Your Adire can spoil in one wash.',
    icon: '🚫'
  },
  {
    title: '4. Do Not Soak Overnight',
    how: 'Wash and remove it quickly. Do not leave Adire inside water overnight, even if it is dirty.',
    why: 'Indigo will continue to bleed in water. The longer it stays, the more dye it will lose.',
    ifNot: 'The water will turn blue-black, and the cloth will lose 30 to 40 percent of its colour in one night. Dark blue will become light blue.',
    icon: '⏰'
  },
  {
    title: '5. Dry In Shade, Not Direct Hot Sun',
    how: 'Hang it in shade where air flows. If you must use sun, do not pass 30 to 45 minutes. Turn it inside out to dry.',
    why: 'Sun is a natural bleacher. Hot sun can fade indigo quickly.',
    ifNot: 'The colour will fade unevenly. One side will be dark, one side will be light. After 3 to 4 sun dries, your Adire will look like an old faded wrapper.',
    icon: '☀️'
  },
  {
    title: '6. Iron Inside Out, Low Heat',
    how: 'Iron inside out. Use low or medium heat. Do not put the iron directly on the pattern. If you use steam, use a small amount.',
    why: 'Direct hot iron can burn cotton and melt wax for Batik Adire.',
    ifNot: 'Shine marks will show on the pattern. For Batik, the wax will melt and the pattern will smear. The cloth can burn slightly.',
    icon: '👔'
  },
  {
    title: '7. First Wash - Wash Alone',
    how: 'For the first 2 washes, wash your Adire alone. Do not mix it with white cloth or other clothes. Add a small amount of salt and vinegar for the first wash if you want. It helps to lock the colour.',
    why: 'New Adire will bleed a small amount of dye for the first washes. This is normal.',
    ifNot: 'It will stain your white shirt, singlet, or bedsheet. Blue stains that will not come out. You will spoil other clothes too.',
    icon: '🧺'
  },
  {
    title: '8. Store Well - No Plastic Bag, No Damp Place',
    how: 'Fold and keep it in a dry, airy place. Use a cotton bag or wardrobe. Put camphor or cedar to stop insects. Do not keep it in a damp place or a plastic bag with no air.',
    why: 'Damp and no air causes mould. Mould will eat cotton.',
    ifNot: 'Mould and musty smell will enter. Brown or black spots will show. The cloth can tear when you wear it because mould has weakened it.',
    icon: '📦'
  },
  {
    title: '9. No Dry Cleaning With Strong Chemical',
    how: 'Tell your dry cleaner: No strong chemical, hand wash cold only. If they do not know Adire, do not give it to them.',
    why: 'Many dry cleaners use strong solvents that kill indigo.',
    ifNot: 'Your dry cleaner can return your ₦35,000 Adire as a faded, patchy cloth. There will be no refund.',
    icon: '🧴'
  },
]

export default function Care() {
  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HISTORY IMAGE BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img src={HISTORY_BG} alt="" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      <div className="relative">
        {/* HEADER */}
        <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white">
          <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">CARE GUIDE • KEEP IT FOR 10+ YEARS</span>
          <h1 className="text-[32px] font-black leading-none mt-3">How To Care For Adire</h1>
          <p className="text-white/80 text-sm mt-2 max-w-[300px]">Follow these 9 rules and your Adire will last 10 years or more. Break them and it can spoil in 2 washes.</p>
          <div className="flex gap-2 mt-3 text-[11px] font-bold">
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Cold Water Only</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Hand Wash Only</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Dry In Shade</span>
          </div>
        </div>

        {/* QUICK RULE */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-lg border border-[#C9A227]/40">
          <h3 className="font-black text-[16px]">The Quick Rule To Remember</h3>
          <div className="grid grid-cols-2 gap-2 mt-3 text-[12px]">
            <div className="bg-green-50 rounded-xl p-3">
              <p className="font-bold text-green-700">✅ Do This</p>
              <p className="text-gray-700 mt-1">Cold water</p>
              <p className="text-gray-700">Hand wash</p>
              <p className="text-gray-700">Dry in shade</p>
              <p className="text-gray-700">Wash inside out</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <p className="font-bold text-red-600">❌ Never Do This</p>
              <p className="text-gray-700 mt-1">Hot water</p>
              <p className="text-gray-700">Bleach or machine</p>
              <p className="text-gray-700">Hot direct sun</p>
              <p className="text-gray-700">Soak overnight</p>
            </div>
          </div>
        </div>

        {/* CARE CARDS */}
        <div className="space-y-4 mt-4">
          {cares.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl p-4 shadow-lg">
              <div className="flex gap-3 items-start">
                <span className="text-[26px]">{c.icon}</span>
                <h3 className="font-black text-[17px] leading-tight">{c.title}</h3>
              </div>

              <div className="mt-3 space-y-3">
                <div className="bg-[#FFF8ED] rounded-xl p-3">
                  <p className="text-[11px] font-extrabold tracking-widest text-[#0F1B4D]">HOW TO DO IT</p>
                  <p className="text-[13px] text-gray-700 mt-1 leading-relaxed">{c.how}</p>
                </div>
                <div className="bg-green-50 rounded-xl p-3">
                  <p className="text-[11px] font-extrabold tracking-widest text-green-700">WHY IT MATTERS</p>
                  <p className="text-[13px] text-gray-700 mt-1 leading-relaxed">{c.why}</p>
                </div>
                <div className="bg-red-50 rounded-xl p-3">
                  <p className="text-[11px] font-extrabold tracking-widest text-red-600">IF YOU DO NOT FOLLOW IT</p>
                  <p className="text-[13px] text-gray-700 mt-1 leading-relaxed">{c.ifNot}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* REAL TALK */}
        <div className="bg-[#C9A227] rounded-2xl p-4 mt-4">
          <h3 className="font-black text-[16px]">The Truth About Adire:</h3>
          <p className="text-[13px] leading-relaxed mt-1">Adire is handmade art. It is not machine print. It needs a little love. If you treat it like ordinary Ankara, it will fade. If you treat it like the art that it is, it will last, and it will even look better as it ages - deeper, softer, and richer.</p>
        </div>

        {/* HELP */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mt-4 text-center">
          <h3 className="font-black text-[16px]">Has Your Adire Faded? Need Help?</h3>
          <p className="text-[13px] text-gray-600 mt-1">Message us, and we will tell you how to revive it.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, my Adire faded, help me" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Ask on WhatsApp</a>
        </div>

        <Link href="/shop" className="block text-center bg-[#0F1B4D] text-white py-3.5 rounded-full font-bold mt-4">Shop Original Adire</Link>
        <Link href="/learn" className="block text-center bg-white py-3 rounded-full font-bold mt-2 border">Back To Learn</Link>
      </div>
    </div>
  )
}
