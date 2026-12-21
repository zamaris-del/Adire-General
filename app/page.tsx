import Link from 'next/link'
export default function Home() {
  return (
    <div>
      <div className="relative h-[520px] rounded-[22px] overflow-hidden bg-[#0F1B4D] mt-4">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=900&q=80">
          <source src="https://videos.pexels.com/video-files/7677252/7677252-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-[#0F1B4D]/30" />
        <div className="relative z-10 p-5 flex flex-col justify-end h-full text-white">
          <span className="bg-[#C9A227] text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full w-fit">✦ ORIGINAL • HANDMADE IN ABEOKUTA</span>
          <h1 className="text-[36px] font-black leading-[1.05] mt-3">Adire Was<br />Born Here.</h1>
          <p className="text-white/90 mt-2">From Kemta, Abeokuta — to the world. Real Eleko, Oniko &amp; Alabere.</p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/shop" className="bg-[#C9A227] text-black px-5 py-3 rounded-full font-bold">Shop Adire →</Link>
            <Link href="/visit" className="bg-white text-[#0F1B4D] px-5 py-3 rounded-full font-bold">Book Tour ₦7,000</Link>
          </div>
          <p className="text-[12px] text-white/60 mt-3">Placeholder video — replace with your real Kemta video later.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow mt-4">
        <h3 className="font-bold text-lg">Why TAG?</h3>
        <p className="text-sm text-gray-600 mt-1">✅ Made by real hands in Kemta<br />✅ Indigo that lasts<br />✅ Visit us &amp; see how it is made</p>
        <Link href="/history" className="inline-block mt-3 bg-[#0F1B4D] text-white px-4 py-2 rounded-full text-sm font-bold">Our Story →</Link>
      </div>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold text-lg">Book a Tour — Olumo Rock + See Adire Made</h3>
        <p className="text-white/80 text-sm">₦7,000 per person.</p>
        <Link href="/visit" className="inline-block mt-3 bg-[#C9A227] text-black px-4 py-2 rounded-full text-sm font-bold">Book My Spot</Link>
      </div>
    </div>
  )
}
