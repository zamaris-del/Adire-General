'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const HERO_SLIDES = ['/hero/hero3.jpg', '/hero/hero4.jpg']

const types = [
  {
    name: 'Adire Eleko',
    aka: 'Cassava Paste / Stencil',
    desc: 'The oldest and most famous type. Makers paint cassava paste with a chicken feather, foam, or stencil on cloth, then dip it in indigo. Where the paste is, the dye does not enter, so the pattern appears in white or light colour.',
    patterns: 'Olokun, Olumo, Sun, Moon, Lizard, Crown, Family symbols',
    feel: 'Bold, sharp lines. Rich and deep indigo.',
    price: 'From ₦25,000',
    img: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600',
    badge: 'Most Popular'
  },
  {
    name: 'Adire Oniko',
    aka: 'Tie and Dye - Raffia Tied',
    desc: 'The cloth is tied tightly with raffia or thread, then dyed. Where it is tied, the dye does not enter. When untied, you will see circles, stars, and sunburst patterns. No two pieces are ever the same.',
    patterns: 'Sunburst, Circles, Stars, Spider web, Flower',
    feel: 'Soft, playful, and colourful. Available in indigo, red, green, and yellow.',
    price: 'From ₦20,000',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600',
    badge: 'Best for Beginners'
  },
  {
    name: 'Adire Alabere',
    aka: 'Sewn / Stitched Tie-Dye',
    desc: 'The cloth is sewn with needle and thread, pulled tight, then dyed. When the thread is removed, fine neat lines appear. This is the most patient type. It can take days to sew one wrapper.',
    patterns: 'Small pleats, neat lines, diamonds, leaves',
    feel: 'Neat, elegant, and soft. Very fine details.',
    price: 'From ₦22,000',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600',
    badge: 'Most Elegant'
  },
  {
    name: 'Adire Batik',
    aka: 'Wax Resist',
    desc: 'Hot wax is drawn on cloth with a brush or stamp, then dyed. The wax cracks slightly, the dye enters the cracks, and it creates the famous cracked marble effect. It is modern and popular for fashion.',
    patterns: 'Flowers, abstract, animals, cracked marble effect',
    feel: 'Smooth and modern. Good for shirts, dresses, and jackets.',
    price: 'From ₦28,000',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600',
    badge: 'Best for Fashion'
  },
  {
    name: 'Adire Oshi',
    aka: 'Freehand Paste',
    desc: 'Similar to Eleko, but the paste is applied freehand without a stencil. It is pure hand drawing. Every piece is original art, made by makers who are very skilled at drawing.',
    patterns: 'Freehand birds, faces, proverbs, custom names',
    feel: 'Artistic and one of a kind. No copy exists.',
    price: 'From ₦35,000',
    img: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600',
    badge: 'One of a Kind'
  },
  {
    name: 'Adire Alabela',
    aka: 'Cut / Applique + Dye',
    desc: 'The cloth is cut and sewn in shapes, then dyed together. It mixes sewing and dyeing. It is used for bold, big patterns and modern agbada and boubou.',
    patterns: 'Big geometric shapes, bold blocks',
    feel: 'Bold, thick, and a statement piece.',
    price: 'From ₦30,000',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',
    badge: 'Statement Piece'
  },
  {
    name: 'Adire Eleko + Oniko (Mixed)',
    aka: 'Combination / Hybrid',
    desc: 'A new style. Makers combine Eleko paste and Oniko tie on one cloth. You will see paste patterns and tie circles together. It is the best of both worlds.',
    patterns: 'Eleko symbols + Oniko sunburst together',
    feel: 'Rich, detailed, and unique. Very popular for owambe.',
    price: 'From ₦32,000',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    badge: 'Best for Owambe'
  },
  {
    name: 'Adire Kampala / Modern Adire',
    aka: 'Machine + Hand Mix / Kampala',
    desc: 'Modern Adire with lighter cotton and brighter colours, sometimes machine printed to look like Adire. At TAG, we never sell fake Kampala as original. We will always tell you which one is handmade and which one is Kampala.',
    patterns: 'Bright, colourful, modern prints',
    feel: 'Light, affordable, and good for everyday wear.',
    price: 'From ₦12,000',
    img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600',
    badge: 'Everyday Wear'
  },
]

export default function Types() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HERO 3 AND HERO 4 SLIDESHOW BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {HERO_SLIDES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>

      <div className="relative">
        {/* HEADER */}
        <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white relative overflow-hidden">
          <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">8 TYPES • HANDMADE IN KEMTA</span>
          <h1 className="text-[32px] font-black leading-none mt-3">Know Your Adire</h1>
          <p className="text-white/80 text-sm mt-2 max-w-[300px]">Learn the difference before you buy, so you will never be cheated with fake prints again.</p>
          <div className="flex gap-1.5 mt-4">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-[#C9A227]' : 'w-1.5 bg-white/40'}`} />
            ))}
          </div>
        </div>

        {/* HOW TO KNOW ORIGINAL */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-lg border border-[#C9A227]/40">
          <h3 className="font-black text-[16px]">How To Know Original Adire?</h3>
          <div className="grid grid-cols-2 gap-2 mt-3 text-[12px]">
            <div className="bg-green-50 rounded-xl p-3">
              <p className="font-bold text-green-700">Original Has</p>
              <p className="text-gray-700 mt-1">Same pattern on front and back</p>
              <p className="text-gray-700">Deep indigo colour</p>
              <p className="text-gray-700">No two pieces are 100% same</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <p className="font-bold text-red-600">Fake Has</p>
              <p className="text-gray-700 mt-1">White back, pattern only on front</p>
              <p className="text-gray-700">Too perfect, machine print</p>
              <p className="text-gray-700">No indigo smell or depth</p>
            </div>
          </div>
        </div>

        {/* TYPES LIST */}
        <div className="space-y-4 mt-4">
          {types.map((t, i) => (
            <div key={t.name} className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="relative">
                <img src={t.img} className="w-full h-[220px] object-cover" alt={t.name} />
                <span className="absolute top-3 left-3 bg-white/95 text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow">#{i + 1} • {t.aka}</span>
                <span className="absolute top-3 right-3 bg-[#C9A227] text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow">{t.badge}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black text-[21px] leading-tight">{t.name}</h3>
                  <span className="bg-[#0F1B4D] text-white text-[12px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap">{t.price}</span>
                </div>
                <p className="text-gray-600 text-[14px] mt-2 leading-relaxed">{t.desc}</p>
                <div className="bg-[#FFF8ED] rounded-xl p-3 mt-3 space-y-1.5">
                  <p className="text-[13px]"><span className="font-bold">Common Patterns:</span> {t.patterns}</p>
                  <p className="text-[13px]"><span className="font-bold">Feel:</span> {t.feel}</p>
                </div>
                <Link href="/shop" className="block text-center mt-3 bg-[#0F1B4D] text-white py-3 rounded-full text-sm font-bold">Shop {t.name.split(' ')[1] || 'This Type'}</Link>
              </div>
            </div>
          ))}
        </div>

        {/* HELP BOX */}
        <div className="bg-[#0F1B4D] rounded-2xl p-5 mt-4 text-center text-white">
          <h3 className="font-black text-lg">Not Sure Which One To Buy?</h3>
          <p className="text-sm text-white/80 mt-1">Tell us your event, your budget, and your colour. We will recommend the best one for you.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, help me choose Adire type" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Ask on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
