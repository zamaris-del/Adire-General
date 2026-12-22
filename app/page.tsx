'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Home() {
  const slides = [
    '/hero/hero1.jpg',
    '/hero/hero2.jpg',
    '/hero/hero3.jpg',
    '/hero/hero4.jpg',
  ]
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      {/* HERO SLIDESHOW */}
      <div className="relative h-[580px] rounded-[22px] overflow-hidden bg-[#0F1B4D] mt-4">
        {slides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt="The Adire General"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-[#0F1B4D]/20" />
        
        <div className="relative z-10 p-5 flex flex-col justify-end h-full text-white">
          <div className="flex items-center gap-2">
            <img src="/logo1.png" alt="TAG" className="h-10 w-auto bg-white rounded-lg p-1" />
            <span className="bg-[#C9A227] text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full w-fit">ORIGINAL • HANDMADE IN ABEOKUTA</span>
          </div>
          <h1 className="text-[38px] font-black leading-[1.05] mt-3">The Best Place<br />To Buy Real Adire.</h1>
          <p className="text-white/90 mt-2 max-w-md">No imitations. No machine prints. Only original Eleko, Oniko and Alabere — made by hand in Kemta, Abeokuta.</p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/shop" className="bg-[#C9A227] text-black px-5 py-3 rounded-full font-bold">Shop Adire →</Link>
            <Link href="/visit" className="bg-white text-[#0F1B4D] px-5 py-3 rounded-full font-bold">Book Tour ₦5,000</Link>
          </div>
          <div className="flex gap-2 mt-4">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-[#C9A227]' : 'w-2 bg-white/50'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="bg-white rounded-2xl p-5 shadow mt-4">
        <div className="flex items-center gap-3">
          <img src="/logo1.png" alt="The Adire General" className="h-16 w-auto object-contain border rounded-xl p-1" />
          <div>
            <h2 className="font-black text-2xl text-[#0F1B4D] leading-none">Welcome to The Adire General</h2>
            <p className="text-sm text-gray-500 mt-1">Your Trusted Adire Store — From the Source.</p>
          </div>
        </div>

        <p className="text-[15px] text-gray-700 mt-4 leading-relaxed">
          <b>The Adire General</b> is not just an online shop. We are a real workshop in <b>Kemta, Abeokuta</b> — the home of Adire. Our hands are in indigo every day. We dye, tie, paint, sun-dry, iron and package everything ourselves.
        </p>
        <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">
          When you buy from us, you are not buying from a middleman. You are buying directly from the people who made it. Your fabric will have the true colour, true pattern and true story of Abeokuta.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl">🏭</p>
            <p className="font-bold text-sm">Our Own Workshop</p>
            <p className="text-xs text-gray-500">Kemta, Abeokuta</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl">👩🏾‍🎨</p>
            <p className="font-bold text-sm">15+ Artisans</p>
            <p className="text-xs text-gray-500">Skilled local hands</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl">👥</p>
            <p className="font-bold text-sm">1,000+ Happy Customers</p>
            <p className="text-xs text-gray-500">Nigeria • UK • US</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl">⭐</p>
            <p className="font-bold text-sm">4.9 / 5 Rating</p>
            <p className="text-xs text-gray-500">From real customers</p>
          </div>
        </div>
      </div>

      {/* WHY YOU CAN TRUST US */}
      <div className="bg-[#0F1B4D] text-white rounded-2xl p-5 mt-4">
        <span className="bg-[#C9A227] text-black text-[11px] font-bold px-3 py-1 rounded-full">WHY CUSTOMERS TRUST US</span>
        <h2 className="font-black text-2xl mt-3">We Do Not Hide. Come and See Us.</h2>
        <div className="space-y-4 mt-4 text-sm">
          <div className="flex gap-3">
            <span className="text-xl">✅</span>
            <div><b>100% Original — No Machine Prints:</b><br /><span className="text-white/80">If it is a print, we will tell you it is a print. Our Adire is handmade. You can check the back of the fabric — handmade work is never as perfect as a machine, and that is the proof.</span></div>
          </div>
          <div className="flex gap-3">
            <span className="text-xl">👀</span>
            <div><b>Visit Our Workshop or Video Call Us:</b><br /><span className="text-white/80">You can visit us in Kemta to see how we work, or we can video call you to show you your fabric before we send it.</span></div>
          </div>
          <div className="flex gap-3">
            <span className="text-xl">🔒</span>
            <div><b>Secure Payment and Tracking:</b><br /><span className="text-white/80">Pay with Paystack, Bank Transfer or WhatsApp. After payment, we will send you your tracking number the same day.</span></div>
          </div>
          <div className="flex gap-3">
            <span className="text-xl">↩️</span>
            <div><b>Easy Exchange:</b><br /><span className="text-white/80">If the fabric is not what you ordered, or it has a fault, message us within 3 days and we will exchange it. No stress.</span></div>
          </div>
          <div className="flex gap-3">
            <span className="text-xl">🚚</span>
            <div><b>Fast Delivery:</b><br /><span className="text-white/80">Lagos 1-2 days, Other States 2-4 days, UK/US 4-7 days with DHL.</span></div>
          </div>
        </div>
        <div className="flex gap-2 mt-5 flex-wrap">
          <Link href="/shop" className="bg-[#C9A227] text-black px-5 py-3 rounded-full font-bold">Shop Best Sellers →</Link>
          <Link href="/custom" className="bg-white text-[#0F1B4D] px-5 py-3 rounded-full font-bold">Create a Custom Order</Link>
        </div>
      </div>

      {/* OUR SHOPS */}
      <div className="bg-white rounded-2xl p-5 shadow mt-4">
        <h3 className="font-bold text-lg">Visit Our Shops</h3>
        <p className="text-sm text-gray-600 mt-1">Come and see our fabrics in person. You can touch them, compare them and choose your favourite.</p>
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="font-bold">📍 Shop A — Adire Mall</p>
            <p className="text-sm text-gray-600 mt-1">Adire Mall Bridge, Kemta Adire Market, Itoku, Abeokuta.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Adire+Mall+Bridge+Kemta+Adire+Market+Itoku+Abeokuta" target="_blank" className="inline-block mt-2 text-[#0F1B4D] text-sm font-bold underline">Get Directions →</a>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="font-bold">📍 Shop B — Chief Mrs. Miniyat Jojolola House</p>
            <p className="text-sm text-gray-600 mt-1">Chief Mrs. Miniyat Jojolola House, Better Life, Kemta, Itoku, Abeokuta.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Chief+Mrs+Miniyat+Jojolola+House+Better+Life+Kemta+Itoku+Abeokuta" target="_blank" className="inline-block mt-2 text-[#0F1B4D] text-sm font-bold underline">Get Directions →</a>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">Both shops are in Kemta, Itoku, Abeokuta — the home of Adire. Ask for The Adire General (TAG) when you arrive.</p>
      </div>

      {/* REVIEWS */}
      <div className="bg-[#FFF8E1] rounded-2xl p-5 mt-4">
        <h3 className="font-bold text-lg">What Our Customers Say</h3>
        <div className="grid md:grid-cols-3 gap-3 mt-3">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-[#C9A227]">★★★★★</p>
            <p className="text-sm mt-1">"This is original Adire. I have bought in Lagos before and it faded. This one is real. I have ordered again."</p>
            <p className="text-xs font-bold mt-2">— Adaeze, Lagos • Verified Buyer</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-[#C9A227]">★★★★★</p>
            <p className="text-sm mt-1">"I ordered from the UK and it arrived in 5 days. The quality is better than I expected. They even video called me."</p>
            <p className="text-xs font-bold mt-2">— Tunde, London • Verified Buyer</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-[#C9A227]">★★★★★</p>
            <p className="text-sm mt-1">"I visited their workshop in Abeokuta. Real hands are making it. I trust them 100%."</p>
            <p className="text-xs font-bold mt-2">— Funke, Abuja • Visited Workshop</p>
          </div>
        </div>
      </div>

      {/* TOUR + WHOLESALE */}
      <div className="bg-white rounded-2xl p-5 shadow mt-4">
        <h3 className="font-bold text-lg">Come and See How We Make It</h3>
        <p className="text-sm text-gray-600">Olumo Rock + Workshop Tour — ₦5,000 per person. See, touch and make your own Adire.</p>
        <Link href="/visit" className="inline-block mt-3 bg-[#0F1B4D] text-white px-5 py-2.5 rounded-full text-sm font-bold">Book My Spot →</Link>
      </div>

      <div className="bg-black text-white rounded-2xl p-5 mt-4 text-center">
        <img src="/logo1.png" alt="TAG" className="h-14 mx-auto bg-white rounded-xl p-1" />
        <h3 className="font-bold text-lg mt-3">Boutique Owners & Resellers</h3>
        <p className="text-sm text-white/70">Buy in bulk and make a better profit. We supply boutiques in Nigeria and abroad.</p>
        <Link href="/wholesale" className="inline-block mt-3 bg-[#C9A227] text-black px-5 py-3 rounded-full text-sm font-bold">Get Wholesale Price →</Link>
      </div>
    </div>
  )
}
