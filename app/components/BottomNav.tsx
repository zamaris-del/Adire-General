'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/shop', label: 'Shop', icon: '🛍️' },
  { href: '/types', label: 'Types', icon: '🎨' },
  { href: '/visit', label: 'Visit', icon: '📍' },
  { href: '/history', label: 'Story', icon: '📖' },
]

export default function BottomNav() {
  const path = usePathname()
  return (
    <nav className="fixed left-3 right-3 bottom-3 bg-[#0F1B4D] rounded-full p-2 flex justify-between z-[100] shadow-2xl">
      {links.map(l => (
        <Link key={l.href} href={l.href} className={`flex-1 text-center text-[11px] py-2 rounded-full ${path === l.href ? 'bg-white text-[#0F1B4D] font-bold' : 'text-[#B9C0E0]'}`}>
          <span className="block text-[18px] leading-none">{l.icon}</span>{l.label}
        </Link>
      ))}
    </nav>
  )
}
