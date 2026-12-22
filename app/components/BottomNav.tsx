'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/shop', label: 'Shop', icon: '🛍️' },
  { href: '/custom', label: 'Custom', icon: '✨' },
  { href: '/learn', label: 'Learn', icon: '📖' },
  { href: '/more', label: 'More', icon: '☰' },
]

export default function BottomNav() {
  const path = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return path === '/'
    return path === href || path.startsWith(href + '/')
  }

  // Also highlight Learn when user is inside History, Types, or Care
  const isLearnActive = path === '/learn' || path === '/history' || path === '/types' || path === '/care'
  // Also highlight More when user is inside Visit, Wholesale, or Contact
  const isMoreActive = path === '/more' || path === '/visit' || path === '/wholesale' || path === '/contact'

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex justify-around max-w-lg mx-auto py-2 px-2">
        {items.map((item) => {
          let active = isActive(item.href)
          if (item.href === '/learn') active = isLearnActive
          if (item.href === '/more') active = isMoreActive
          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center min-w-[60px] py-1">
              <span className={`w-11 h-7 flex items-center justify-center rounded-full text-[16px] transition ${active ? 'bg-[#0F1B4D] text-white' : 'text-gray-500'}`}>
                {item.icon}
              </span>
              <span className={`text-[11px] font-bold mt-0.5 ${active ? 'text-[#0F1B4D]' : 'text-gray-500'}`}>{item.label}</span>
            </Link>
          )
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </div>
  )
}
