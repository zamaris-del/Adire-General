import './globals.css'
import BottomNav from './components/BottomNav'

export const metadata = { title: 'TAG — The Adire Gallery', description: 'Adire Was Born Here. Kemta, Abeokuta.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FFF8ED] pb-[110px]">
        <header className="sticky top-0 z-50 bg-[#0F1B4D] text-white flex justify-between items-center px-4 py-3">
          <div className="font-black text-xl tracking-wide">TAG <span className="text-[#C9A227]">•</span> <span className="text-[11px] tracking-[2px] font-normal">THE ADIRE GALLERY</span></div>
          <span className="bg-[#C9A227] text-black text-[11px] font-extrabold px-2 py-1 rounded-full">ABEOKUTA • KEMTA</span>
        </header>
        <main className="max-w-[900px] mx-auto px-4">{children}</main>
        <BottomNav />
      </body>
    </html>
  )
}
