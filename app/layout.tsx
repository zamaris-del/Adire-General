import './globals.css'
import Link from 'next/link'
import BottomNav from './components/BottomNav'

export const metadata = { title: 'TAG — The Adire General', description: 'The Best Place To Buy Real Adire. Kemta, Abeokuta.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FFF8ED] pb-[110px]">
        <header className="sticky top-0 z-50 bg-[#0F1B4D] text-white">
          <div className="max-w-[900px] mx-auto flex justify-between items-center px-4 py-2">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo1.png" alt="The Adire General" className="h-11 w-auto bg-white rounded-lg p-1 object-contain" />
              <div className="leading-none">
                <p className="font-black text-[16px] tracking-wide">THE ADIRE GENERAL</p>
                <p className="text-[10px] text-white/70 tracking-widest mt-0.5">ORIGINAL • HANDMADE • ABEOKUTA</p>
              </div>
            </Link>
            <span className="bg-[#C9A227] text-black text-[11px] font-extrabold px-2 py-1 rounded-full whitespace-nowrap">ABEOKUTA • KEMTA</span>
          </div>
        </header>
        <main className="max-w-[900px] mx-auto px-4">{children}</main>
        <BottomNav />
      </body>
    </html>
  )
}
