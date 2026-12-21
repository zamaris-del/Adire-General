export default function Contact() {
  const socials = [
    { name: 'WhatsApp', handle: '@theadiregallery', desc: 'Fastest — chat us now', link: 'https://wa.me/2340000000000', color: 'bg-[#1A7A4A]', icon: '💬' },
    { name: 'Instagram', handle: '@theadiregallery', desc: 'Photos, Reels, New drops', link: 'https://instagram.com/REPLACE_ME', color: 'bg-[#E1306C]', icon: '📸' },
    { name: 'TikTok', handle: '@theadiregallery', desc: 'Watch how Adire is made', link: 'https://tiktok.com/@REPLACE_ME', color: 'bg-black', icon: '🎵' },
    { name: 'Facebook', handle: 'The Adire Gallery', desc: 'Follow + Reviews', link: 'https://facebook.com/REPLACE_ME', color: 'bg-[#1877F2]', icon: '📘' },
    { name: 'Twitter / X', handle: '@theadiregallery', desc: 'Updates + Stories', link: 'https://x.com/REPLACE_ME', color: 'bg-black', icon: '𝕏' },
  ]

  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Contact Us</h1>
      <p className="text-gray-600 text-sm">We're at Kemta, Abeokuta. Talk to us, visit us.</p>

      {/* SOCIALS */}
      <h2 className="font-black text-lg mt-5">Follow Us</h2>
      <div className="space-y-3 mt-3">
        {socials.map(s => (
          <a key={s.name} href={s.link} target="_blank" className="bg-white rounded-2xl p-4 shadow flex items-center gap-3">
            <span className={`${s.color} text-white w-[48px] h-[48px] rounded-full flex items-center justify-center text-xl shrink-0`}>{s.icon}</span>
            <div className="flex-1">
              <p className="font-bold">{s.name} <span className="text-gray-500 font-normal text-sm">{s.handle}</span></p>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
            <span className="font-bold">→</span>
          </a>
        ))}
      </div>
      <p className="text-[11px] text-gray-500 mt-2 text-center">⚠️ Links na placeholder — replace REPLACE_ME / 2340000000000 with your real links later.</p>

      {/* SHOPS */}
      <h2 className="font-black text-lg mt-6">Our Shops — Visit Us</h2>

      <div className="bg-white rounded-2xl p-4 shadow mt-3">
        <span className="bg-[#0F1B4D] text-white text-xs font-bold px-2 py-1 rounded-full">SHOP A</span>
        <h3 className="font-black text-lg mt-2">Adire Mall Bridge</h3>
        <p className="text-gray-700 text-sm mt-1">Kemta Adire Market, Itoku, Abeokuta,<br />Ogun State, Nigeria</p>
        <p className="text-sm text-gray-600 mt-2">🕒 Mon - Sat, 9am - 6pm<br />🛍️ Main shop — full collection, wholesale, tour pickup</p>
        <div className="flex gap-2 mt-3">
          <a href="https://wa.me/2340000000000?text=Hello, I want to visit Shop A - Adire Mall Bridge" target="_blank" className="flex-1 text-center bg-[#1A7A4A] text-white py-2 rounded-full text-sm font-bold">WhatsApp Shop A</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Adire+Mall+Bridge+Kemta+Adire+Market+Itoku+Abeokuta" target="_blank" className="flex-1 text-center bg-[#0F1B4D] text-white py-2 rounded-full text-sm font-bold">Get Directions →</a>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow mt-3">
        <span className="bg-[#C9A227] text-black text-xs font-bold px-2 py-1 rounded-full">SHOP B</span>
        <h3 className="font-black text-lg mt-2">Chief Mrs Miniyat Jojolola House</h3>
        <p className="text-gray-700 text-sm mt-1">Better Life, Kemta, Itoku, Abeokuta,<br />Ogun State, Nigeria</p>
        <p className="text-sm text-gray-600 mt-2">🕒 Mon - Sat, 9am - 6pm<br />🏠 Home of the maker — see dyeing pits, meet makers</p>
        <div className="flex gap-2 mt-3">
          <a href="https://wa.me/2340000000000?text=Hello, I want to visit Shop B - Jojolola House" target="_blank" className="flex-1 text-center bg-[#1A7A4A] text-white py-2 rounded-full text-sm font-bold">WhatsApp Shop B</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Chief+Mrs+Miniyat+Jojolola+House+Better+Life+Kemta+Itoku+Abeokuta" target="_blank" className="flex-1 text-center bg-[#0F1B4D] text-white py-2 rounded-full text-sm font-bold">Get Directions →</a>
        </div>
      </div>

      {/* EMAIL */}
      <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4">
        <p><b>📧 Email:</b><br />hello@theadiregallery.com</p>
        <p className="mt-2"><b>📞 Phone / WhatsApp:</b><br />+234 000 000 0000 — <span className="text-gray-500 text-xs">(replace with real number)</span></p>
      </div>

      <a href="https://wa.me/2340000000000?text=Hello TAG, I want to ask about Adire" target="_blank" className="block text-center bg-[#1A7A4A] text-white py-3 rounded-full font-bold mt-4">Message Us on WhatsApp</a>
    </div>
  )
}
