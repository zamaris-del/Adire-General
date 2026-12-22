import Link from 'next/link'

const cards = [
  {
    href: '/visit',
    icon: '📍',
    title: 'Book A Tour',
    desc: 'Climb Olumo Rock and see Adire being made in Kemta. ₦7,000 per person.',
    tag: 'Olumo Rock + Kemta',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600'
  },
  {
    href: '/wholesale',
    icon: '📦',
    title: 'Wholesale',
    desc: 'Buy 20 pieces or more direct from makers. Up to 30% off retail price.',
    tag: 'For Boutiques & Resellers',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600'
  },
  {
    href: '/contact',
    icon: '💬',
    title: 'Contact Us',
    desc: 'Talk to us on WhatsApp, call us, or visit our shops in Kemta, Abeokuta.',
    tag: 'We Reply Fast',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600'
  },
]

export default function More() {
  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">More</h1>
      <p className="text-gray-600 text-sm mt-1">Tours, wholesale, and how to reach us.</p>

      <div className="space-y-4 mt-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="block bg-white rounded-2xl overflow-hidden shadow">
            <div className="relative">
              <img src={c.img} alt={c.title} className="w-full h-[180px] object-cover" />
              <span className="absolute top-3 left-3 bg-[#C9A227] text-black text-[11px] font-extrabold px-3 py-1.5 rounded-full">{c.tag}</span>
            </div>
            <div className="p-4 flex gap-3">
              <span className="text-[28px]">{c.icon}</span>
              <div>
                <h3 className="font-black text-[18px]">{c.title}</h3>
                <p className="text-[13px] text-gray-600 mt-1 leading-relaxed">{c.desc}</p>
                <p className="text-[13px] font-bold text-[#0F1B4D] mt-2">Open →</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-[#0F1B4D] rounded-2xl p-5 mt-4 text-center text-white">
        <h3 className="font-black text-lg">Need Help Now?</h3>
        <p className="text-sm text-white/80 mt-1">Message us on WhatsApp. We reply within minutes during working hours.</p>
        <a href="https://wa.me/2340000000000?text=Hello TAG" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Chat on WhatsApp</a>
      </div>
    </div>
  )
}
