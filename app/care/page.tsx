import Link from 'next/link'

export default function Care() {
  const cares = [
    {
      title: '1. Wash With Cold Water Only',
      how: 'Use cold water + small mild soap (like mild bar soap or gentle detergent). Wash by hand, gently squeeze. No soak for long — max 10-15 mins.',
      why: 'Indigo dye sits on top of cotton. Hot water opens the cotton and pulls dye comot fast.',
      ifNot: '❌ Colour go fade fast. Your deep blue go turn pale grey-blue after 2-3 washes. Pattern go look washed out, old.',
    },
    {
      title: '2. Always Wash Inside Out',
      how: 'Turn the Adire inside out before you put am for water. Wash the inside, no rub the patterned side hard.',
      why: 'The pattern dey for outside. Rubbing am direct dey remove dye and paste lines.',
      ifNot: '❌ Pattern go peel / blur. Eleko lines go break. After few washes, you no go fit see the design again.',
    },
    {
      title: '3. No Bleach, No Strong Soap, No Machine',
      how: 'Never use bleach, hypo, Omo strong, or harsh detergent. Never put for washing machine. Hand wash only.',
      why: 'Bleach na chemical wey kills indigo. Machine dey twist and rub cloth too hard for handmade dye.',
      ifNot: '❌ Bleach go eat the colour — you go see white patches, yellow stains. Machine go tear the cloth and spoil tie-dye circles. Adire fit spoil for ONE wash.',
    },
    {
      title: '4. Do Not Soak Overnight',
      how: 'Wash and remove sharp-sharp. No leave Adire inside water overnight, even if e dirty.',
      why: 'Indigo go continue to bleed for water. The longer e stay, the more dye e lose.',
      ifNot: '❌ Water go turn blue-black, cloth go lose 30-40% of colour for one night. Dark blue go become light blue.',
    },
    {
      title: '5. Dry For Shade, Not Direct Hot Sun',
      how: 'Hang for shade where air dey blow. If you must use sun, no pass 30-45 mins. Turn inside out to dry.',
      why: 'Sun na natural bleacher. Hot Abeokuta sun fit fade indigo quick.',
      ifNot: '❌ Colour go fade uneven — one side dark, one side light. After 3-4 sun-dries, your Adire go look like old faded wrapper.',
    },
    {
      title: '6. Iron Inside Out, Low Heat',
      how: 'Iron for inside out. Use low / medium heat. No put iron direct for pattern. If you use steam, use small.',
      why: 'Direct hot iron fit burn cotton and melt wax for Batik Adire.',
      ifNot: '❌ Shine marks go show for pattern. For Batik, wax go melt and pattern go smear. Cloth fit burn small-small.',
    },
    {
      title: '7. First Wash — Wash Alone',
      how: 'First 2 washes, wash your Adire ALONE. No mix with white cloth or other clothes. Add small salt + small vinegar for first wash if you want — e help lock colour.',
      why: 'New Adire go bleed small dye for first washes. Na normal.',
      ifNot: '❌ E go stain your white shirt, white singlet, bedsheet — blue stains wey no go comot. You go spoil other clothes too.',
    },
    {
      title: '8. Store Well — No Plastic Bag, No Damp Place',
      how: 'Fold and keep for dry, airy place. Use cotton bag or wardrobe. Put camphor / cedar to stop insects. No keep for damp wall or plastic nylon wey no get air.',
      why: 'Damp + no air = mould. Mould go chop cotton.',
      ifNot: '❌ Mould / musty smell go enter. Brown / black spots go show. Cloth fit tear when you wear am because mould don weaken am.',
    },
    {
      title: '9. No Dry Cleaning With Strong Chemical',
      how: 'Tell dry cleaner: “No strong chemical, hand wash cold only.” If dem no sabi Adire, no give them.',
      why: 'Many dry cleaners use strong solvent wey kill indigo.',
      ifNot: '❌ Dry cleaner fit return your ₦35,000 Adire as faded, patchy cloth. No refund.',
    },
  ]

  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">How To Care For Adire</h1>
      <p className="text-gray-600 text-sm">Follow these 9 rules, your Adire go last 10+ years. Break them, e fit spoil for 2 washes.</p>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold">Quick Rule:</h3>
        <p className="text-white/90 text-sm mt-1">Cold water + Hand wash + Shade dry + Inside out = Adire go shine for years.</p>
        <p className="text-white/90 text-sm mt-1">Hot water + Bleach + Machine + Hot sun = Adire go die quick.</p>
      </div>

      <div className="space-y-4 mt-4">
        {cares.map((c) => (
          <div key={c.title} className="bg-white rounded-2xl p-4 shadow">
            <h3 className="font-black text-lg">{c.title}</h3>
            <p className="text-sm mt-2"><span className="bg-[#FFF8ED] px-2 py-0.5 rounded-full font-bold text-[#0F1B4D]">How To Do Am:</span></p>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">{c.how}</p>
            <p className="text-sm mt-2"><span className="bg-[#E8F5E9] px-2 py-0.5 rounded-full font-bold">Why:</span></p>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">{c.why}</p>
            <p className="text-sm mt-2"><span className="bg-[#FCE4EC] px-2 py-0.5 rounded-full font-bold">⚠️ If You No Follow Am:</span></p>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">{c.ifNot}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#C9A227] rounded-2xl p-4 mt-4">
        <h3 className="font-black">Real Talk:</h3>
        <p className="text-sm leading-relaxed mt-1">Adire na handmade. E no be machine print. E need small love. If you treat am like ordinary Ankara, e go fade. If you treat am like the art wey e be, e go last, and e go even look better as e old small — deeper, softer, richer.</p>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow mt-4 text-center">
        <h3 className="font-bold">Your Adire don fade? Need help?</h3>
        <p className="text-sm text-gray-600">Message us, we go tell you how to revive am.</p>
        <a href="https://wa.me/2340000000000?text=Hello TAG, my Adire faded, help me" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-5 py-2 rounded-full text-sm font-bold">Ask on WhatsApp</a>
      </div>

      <Link href="/shop" className="block text-center bg-[#0F1B4D] text-white py-3 rounded-full font-bold mt-4">Shop Original Adire →</Link>
    </div>
  )
}
