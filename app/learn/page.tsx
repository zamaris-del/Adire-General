import Link from 'next/link'

const cards = [
  {
    href: '/history',
    icon: '📖',
    title: 'Our History',
    desc: 'How Adire started in Abeokuta, and how Kemta became the home of Adire.',
    tag: 'Start Here',
    img: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600'
  },
  {
    href: '/types',
    icon: '🎨',
    title: 'Know Your Adire - 8 Types',
    desc: 'Eleko, Oniko, Alabere, Batik, Oshi and more. Learn the difference before you buy.',
    tag: 'Most Popular',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600'
  },
  {
    href: '/care',
    icon: '🧺',
    title: 'How To Care For Your Adire',
    desc: 'How to wash, dry, iron and store your Adire so the colour stays deep for years.',
    tag: 'After You Buy',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600'
  },
]

export default function Learn() {
  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Learn Adire</h1>
      <p className="text-gray-600 text-sm mt-1">Learn before you buy, so you will never be cheated with fake prints again.</p>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold">Why Learn First?</h3>
        <p className="text-white/80 text-sm mt-1">Original Adire has the same pattern on the front and back. Fake prints have a white back. When you know this, nobody can cheat you.</p>
      </div>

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

      <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4 text-center">
        <h3 className="font-bold">Ready To Buy?</h3>
        <p className="text-sm text-gray-600">Now that you know the difference, go and shop original.</p>
        <Link href="/shop" className="inline-block mt-3 bg-[#0F1B4D] text-white px-6 py-3 rounded-full text-sm font-bold">Shop Original Adire</Link>
      </div>
    </div>
  )
}
