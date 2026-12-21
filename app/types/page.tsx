import Link from 'next/link'

const types = [
  {
    name: 'Adire Eleko',
    aka: 'Cassava Paste / Stencil',
    desc: 'The oldest and most famous. Makers paint cassava paste (eko) with chicken feather, foam, or stencil on cloth, then dip for indigo. Where paste dey, dye no enter — pattern go show white / light.',
    patterns: 'Olokun, Olumo, Sun, Moon, Lizard, Crown, Family symbols',
    feel: 'Bold, sharp lines. Heavy, rich indigo.',
    price: 'From ₦25,000',
    img: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600'
  },
  {
    name: 'Adire Oniko',
    aka: 'Tie & Dye — Raffia Tied',
    desc: 'Cloth tied tight with raffia / thread, then dyed. Where e tie, dye no enter. Untie am, you see circles, stars, sunburst. No two pieces ever same.',
    patterns: 'Sunburst, Circles, Stars, Spider web, Flower',
    feel: 'Soft, playful, colourful. Can use many colours — indigo, red, green, yellow.',
    price: 'From ₦20,000',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600'
  },
  {
    name: 'Adire Alabere',
    aka: 'Sewn / Stitched Tie-Dye',
    desc: 'Cloth sewn with needle and thread, pulled tight, then dyed. When you remove thread, fine neat lines appear. Na the most patient type — e fit take days to sew one wrapper.',
    patterns: 'Small pleats, neat lines, diamonds, leaves',
    feel: 'Neat, elegant, soft. Very fine details.',
    price: 'From ₦22,000',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600'
  },
  {
    name: 'Adire Batik',
    aka: 'Wax Resist',
    desc: 'Hot wax drawn on cloth with brush / stamp, then dyed. Wax crack small-small, dye enter crack — e give that famous cracked / marble effect. Modern, popular for fashion.',
    patterns: 'Flowers, abstract, animals, cracked marble effect',
    feel: 'Smooth, modern. Good for shirts, dresses, jackets.',
    price: 'From ₦28,000',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600'
  },
  {
    name: 'Adire Oshi',
    aka: 'Starch / Freehand Paste',
    desc: 'Like Eleko, but paste applied freehand without stencil — pure hand drawing. Every piece na original art. Makers wey sabi draw well-well dey do am.',
    patterns: 'Freehand birds, faces, proverbs, custom names',
    feel: 'Artistic, one-of-one. No copy.',
    price: 'From ₦35,000',
    img: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600'
  },
  {
    name: 'Adire Alabela',
    aka: 'Cut / Appliqué + Dye',
    desc: 'Cloth cut and sewn in shapes, then dyed together. E mix sewing + dyeing. E dey used for bold, big patterns and modern agbada / boubou.',
    patterns: 'Big geometric shapes, bold blocks',
    feel: 'Bold, thick, statement piece.',
    price: 'From ₦30,000',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600'
  },
  {
    name: 'Adire Eleko + Oniko (Mixed)',
    aka: 'Combination / Hybrid',
    desc: 'New style — makers combine Eleko paste + Oniko tie for one cloth. You go see paste pattern + tie circles together. Best of both worlds.',
    patterns: 'Eleko symbols + Oniko sunburst together',
    feel: 'Rich, busy, unique. Very popular for owambe.',
    price: 'From ₦32,000',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600'
  },
  {
    name: 'Adire Kampala / Modern Adire',
    aka: 'Machine + Hand Mix / Kampala',
    desc: 'Modern Adire — lighter cotton, brighter colours, sometimes machine-printed to look like Adire. We for TAG no sell fake Kampala as original — we go always tell you which be handmade and which be Kampala.',
    patterns: 'Bright, colourful, modern prints',
    feel: 'Light, cheap, everyday wear.',
    price: 'From ₦12,000',
    img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'
  },
]

export default function Types() {
  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Know Your Adire</h1>
      <p className="text-gray-600 text-sm">All 8 types. All handmade in Kemta, Abeokuta — except Kampala wey we go mark clearly.</p>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold">How to know Original?</h3>
        <p className="text-white/80 text-sm mt-1">✅ Back of cloth get same pattern (no white back)<br/>✅ Indigo smell small, colour deep<br/>✅ No two pieces 100% same<br/>❌ If back white and pattern too perfect — na print, no be Adire.</p>
      </div>

      <div className="space-y-4 mt-4">
        {types.map((t, i) => (
          <div key={t.name} className="bg-white rounded-2xl overflow-hidden shadow">
            <div className="relative">
              <img src={t.img} className="w-full h-[220px] object-cover" alt={t.name} />
              <span className="absolute top-3 left-3 bg-[#C9A227] text-black text-xs font-extrabold px-2 py-1 rounded-full">#{i + 1} • {t.aka}</span>
            </div>
            <div className="p-4">
              <h3 className="font-black text-xl">{t.name}</h3>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">{t.desc}</p>
              <p className="text-sm mt-2"><b>Common Patterns:</b> {t.patterns}</p>
              <p className="text-sm"><b>Feel:</b> {t.feel}</p>
              <p className="font-bold text-[#0F1B4D] mt-2">{t.price}</p>
              <Link href="/shop" className="inline-block mt-3 bg-[#0F1B4D] text-white px-4 py-2 rounded-full text-sm font-bold">Shop {t.name.split(' ')[1] || t.name} →</Link>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4 text-center">
        <h3 className="font-bold">Not sure which to buy?</h3>
        <p className="text-sm text-gray-600">Tell us your event, we go recommend.</p>
        <a href="https://wa.me/2340000000000?text=Hello TAG, help me choose Adire type" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-5 py-2 rounded-full text-sm font-bold">Ask on WhatsApp</a>
      </div>
    </div>
  )
}
