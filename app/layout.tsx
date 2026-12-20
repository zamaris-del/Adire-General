import "./globals.css";
import Link from "next/link";
import { SHOP } from "@/data/adire";

export const metadata = {
  title: "ADIRE GENERAL — Adire Was Born Here | Kemta, Itoku, Abeokuta",
  description: "Original Adire from Jojolola House. Eleko, Oniko, Alabere. Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <div className="eleko-grid text-[#FDF6E3] text-center py-3 px-4">
        <p className="font-royal text-[11px] md:text-[12px] tracking-[0.25em]">◆ E N LE ◆ &nbsp; WELCOME TO JOJOLOLA HOUSE &nbsp; ◆ &nbsp; WHERE ADIRE WAS BORN</p>
        <p className="font-story italic text-[15px] text-[#E8C84A] mt-0.5">Owo obinrin ni Adire wa — Adire lives in the hands of women</p>
      </div>

      <header className="sticky top-0 z-50 bg-[#FFFDF5] border-b-[3px] border-[#060D2E]">
        <div className="max-w-6xl mx-auto px-4 h-[76px] flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-[52px] h-[52px] bg-[#060D2E] text-[#E8C84A] flex items-center justify-center font-royal font-black text-[26px] border-2 border-[#C9A227]">À</div>
            <div className="leading-none">
              <div className="font-royal font-black text-[22px] text-[#060D2E]">ADIRE <span className="text-[#C9A227]">GENERAL</span></div>
              <div className="text-[10px] tracking-[0.3em] font-royal font-bold text-[#1B2A6B] mt-1">KEMTA • ITOKU • ABEOKUTA • EST. 1900s</div>
            </div>
          </Link>
          <nav className="hidden md:flex gap-6 font-royal text-[13px] font-bold tracking-wider text-[#060D2E]">
            <Link href="/shop">SHOP</Link><Link href="/types">TYPES</Link><Link href="/history">HISTORY</Link><Link href="/care">CARE</Link><Link href="/visit">VISIT</Link>
          </nav>
          <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="btn-royal !py-2.5 !px-4 !text-[12px]">WhatsApp →</a>
        </div>
        <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3 font-royal text-[12px] font-bold">
          <Link href="/shop" className="bg-[#060D2E] text-white px-4 py-2">SHOP</Link>
          <Link href="/types" className="border-2 border-[#060D2E] px-4 py-2">TYPES</Link>
          <Link href="/history" className="border-2 border-[#060D2E] px-4 py-2">HISTORY</Link>
          <Link href="/care" className="border-2 border-[#060D2E] px-4 py-2">CARE</Link>
          <Link href="/visit" className="border-2 border-[#060D2E] px-4 py-2">VISIT</Link>
        </div>
      </header>

      <main>{children}</main>

      <div className="divider" />
      <footer className="olokun-bg text-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-royal font-black text-[22px]">ADIRE <span className="text-[#E8C84A]">GENERAL</span></div>
            <p className="font-story italic text-[18px] text-[#E8C84A] mt-2">“From the compound of Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland.”</p>
            <p className="text-white/70 text-[16px] mt-2">Kemta, Itoku, Abeokuta, Ogun State. Six generations. One house. One cloth.</p>
          </div>
          <div className="font-royal text-[13px] tracking-wider">
            <div className="text-[#E8C84A] font-black">EXPLORE THE HOUSE</div>
            <div className="grid gap-2 mt-3"><Link href="/shop">— Shop All Adire</Link><Link href="/types">— Learn The Types</Link><Link href="/history">— Our History</Link><Link href="/care">— How To Care</Link><Link href="/visit">— Visit Our Two Shops</Link></div>
          </div>
          <div>
            <div className="font-royal text-[13px] tracking-wider text-[#E8C84A] font-black">FIND US</div>
            <p className="text-white/80 mt-3">WhatsApp: {SHOP.phone}<br/>Email: {SHOP.email}<br/>Hours: {SHOP.hours}</p>
            <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="btn-royal mt-4 inline-block">Chat On WhatsApp</a>
          </div>
        </div>
        <div className="border-t border-white/20 text-center text-[13px] text-white/60 py-4">© 2026 ADIRE GENERAL • Abeokuta • Adire Was Born Here</div>
      </footer>
    </body></html>
  );
}
