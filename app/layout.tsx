import './globals.css'
import Link from 'next/link'
import BottomNav from './components/BottomNav'

export const metadata = { title: 'TAG — The Adire General', description: 'The Best Place To Buy Real Adire. Kemta, Abeokuta.' }

const desktopLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/custom', label: 'Custom' },
  { href: '/learn', label: 'Learn' },
  { href: '/more', label: 'More' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FFF8ED] pb-[90px] lg:pb-0">
        <header className="sticky top-0 z-50 bg-[#0F1B4D] text-white shadow-lg">
          <div className="max-w-[1100px] mx-auto flex justify-between items-center px-4 py-2">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo1.png" alt="The Adire General" className="h-11 w-auto bg-white rounded-lg p-1 object-contain" />
              <div className="leading-none">
                <p className="font-black text-[16px] tracking-wide">THE ADIRE GENERAL</p>
                <p className="text-[10px] text-white/70 tracking-widest mt-0.5">ORIGINAL • HANDMADE • ABEOKUTA</p>
              </div>
            </Link>

            {/* Desktop Menu - Hidden on Mobile */}
            <nav className="hidden lg:flex items-center gap-1">
              {desktopLinks.map((link) => (
                <Link key={link.href} href={link.href} className="px-4 py-2 rounded-full text-sm font-bold text-white/80 hover:bg-white/10 hover:text-white transition">
                  {link.label}
                </Link>
              ))}
              <Link href="/shop" className="ml-2 bg-[#C9A227] text-black px-5 py-2 rounded-full text-sm font-extrabold">
                Shop Now
              </Link>
            </nav>

            <span className="lg:hidden bg-[#C9A227] text-black text-[11px] font-extrabold px-2 py-1 rounded-full whitespace-nowrap">ABEOKUTA • KEMTA</span>
          </div>
        </header>

        <main className="max-w-[900px] mx-auto px-4 min-h-screen">{children}</main>

        {/* Footer - Shows on all pages */}
        <footer className="bg-[#0F1B4D] text-white mt-8">
          <div className="max-w-[900px] mx-auto px-4 py-8">
            <div className="flex items-center gap-2">
              <img src="/logo1.png" alt="The Adire General" className="h-10 w-auto bg-white rounded-lg p-1 object-contain" />
              <div className="leading-none">
                <p className="font-black text-[15px]">THE ADIRE GENERAL</p>
                <p className="text-[10px] text-white/60 tracking-widest mt-0.5">ORIGINAL • HANDMADE • ABEOKUTA</p>
              </div>
            </div>

            <p className="text-white/70 text-[13px] mt-4 leading-relaxed max-w-[500px]">
              Real Adire, handmade in Kemta, Abeokuta. No machine prints. No fake. Direct from the makers to you.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-6 text-[13px]">
              <div>
                <p className="font-black text-[12px] tracking-widest text-[#C9A227]">SHOP</p>
                <div className="flex flex-col gap-2 mt-2 text-white/80">
                  <Link href="/shop">Shop Adire</Link>
                  <Link href="/custom">Custom Order</Link>
                  <Link href="/wholesale">Wholesale</Link>
                </div>
              </div>
              <div>
                <p className="font-black text-[12px] tracking-widest text-[#C9A227]">LEARN & VISIT</p>
                <div className="flex flex-col gap-2 mt-2 text-white/80">
                  <Link href="/learn">Learn Adire</Link>
                  <Link href="/history">Our History</Link>
                  <Link href="/types">8 Types of Adire</Link>
                  <Link href="/care">How To Care</Link>
                  <Link href="/visit">Book A Tour</Link>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 mt-6 pt-4 flex flex-col sm:flex-row justify-between gap-2 text-[12px] text-white/50">
              <p>© 2026 The Adire General. All rights reserved.</p>
              <Link href="/contact" className="text-white/80 font-bold">Contact Us →</Link>
            </div>
          </div>
          {/* Extra space so footer is not hidden behind BottomNav on mobile */}
          <div className="h-[70px] lg:hidden" />
        </footer>

        <BottomNav />
      </body>
    </html>
  )
}
