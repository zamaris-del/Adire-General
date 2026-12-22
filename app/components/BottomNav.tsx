'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/shop', label: 'Shop', icon: '🧵' },
  { href: '/history', label: 'History', icon: '📜' },
  { href: '/custom', label: 'Custom', icon: '🎨' },
  { href: '/visit', label: 'Visit', icon: '📍' },
  { href: '/contact', label: 'Contact', icon: '📞' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed left-1/2 -translate-x-1/2 bottom-4 z-[100] w-[calc(100%-24px)] max-w-[480px]">
      <div className="bg-[#0F1B4D] rounded-full p-1.5 flex justify-between items-center shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-white/10">
        {links.map((l) => {
          const isActive = pathname === l.href
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 rounded-full text-[10px] font-medium transition-all ${
                isActive
                  ? 'bg-white text-[#0F1B4D] font-bold shadow'
                  : 'text-[#B9C0E0] hover:text-white'
              }`}
            >
              <span className="text-[19px] leading-none">{l.icon}</span>
              {l.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
