import "./globals.css";
import Link from "next/link";
import { SHOP } from "@/data/adire";

export const metadata = {
  title: "ADIRE GENERAL — Adire Was Born Here | Kemta, Itoku, Abeokuta",
  description: "Original Adire Eleko, Oniko, Alabere from the house of Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland. Kemta, Itoku, Abeokuta.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* TOP BAR — LIKE MARKET ANNOUNCEMENT */}
        <div className="adire-bg text-white text-center text-[12px] md:text-[13px] font-bold py-2.5 px-4 relative">
          <span className="text-[#F2C94C]">◆</span> E n le! Welcome to Jojolola House — Where Adire Was Born <span className="text-[#F2C94C]">◆</span>
          <span className="hidden md:inline"> • Kemta, Itoku, Abeokuta</span>
        </div>

        {/* HEADER — INDIGO + GOLD */}
        <header className="sticky top-0 z-50 bg-[#FFFDF5]/95 backdrop-blur border-b-[3px] border-[#1B2A6B]">
          <div className="max-w-6xl mx-auto px-4 h-[68px] flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full adire-bg flex items-center justify-center text-white font-black text-lg border-2 border-[#D4A017] shadow-md">A</div>
              <div className="leading-none">
                <div className="font-black text-[19px] tracking-tight text-[#0A1433]">ADIRE <span className="text-[#D4A017]">GENERAL</span></div>
                <div className="text-[10px] font-bold tracking-widest text-[#1B2A6B] mt-0.5">KEMTA • ITOKU • ABEOKUTA</div>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-[#0A1433]">
              <Link href="/shop">Shop</Link>
              <Link href="/types">Types</Link>
              <Link href="/history">History</Link>
              <Link href="/care">Care</Link>
              <Link href="/visit">Visit Us</Link>
            </nav>
            <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="gold-btn px-4 py-2.5 text-sm whitespace-nowrap">WhatsApp →</a>
          </div>
          {/* MOBILE NAV */}
          <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3 text-[13px] font-bold">
            <Link href="/shop" className="bg-[#0A1433] text-white px-4 py-2 rounded-full whitespace-nowrap">Shop</Link>
            <Link href="/types" className="bg-white border-2 border-[#1B2A6B] px-4 py-2 rounded-full whitespace-nowrap">Types</Link>
            <Link href="/history" className="bg-white border-2 border-[#1B2A6B] px-4 py-2 rounded-full whitespace-nowrap">History</Link>
            <Link href="/care" className="bg-white border-2 border-[#1B2A6B] px-4 py-2 rounded-full whitespace-nowrap">Care</Link>
            <Link href="/visit" className="bg-white border-2 border-[#1B2A6B] px-4 py-2 rounded-full whitespace-nowrap">Visit Us</Link>
          </div>
        </header>

        <main>{children}</main>

        {/* FOOTER — LIKE JOJOLOLA HOUSE */}
        <footer className="adire-bg text-white mt-10">
          <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
            <div>
              <div className="font-black text-xl">ADIRE <span className="text-[#F2C94C]">GENERAL</span></div>
              <p className="text-white/80 text-sm mt-2 leading-relaxed">From the compound of Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland. Owo obinrin ni Adire wa — Adire lives in the hands of women.</p>
              <p className="text-[#F2C94C] font-bold text-sm mt-3">◆ Kemta, Itoku, Abeokuta ◆</p>
            </div>
            <div className="text-sm">
              <div className="font-black text-[#F2C94C] tracking-widest text-xs">EXPLORE</div>
              <div className="grid gap-2 mt-3 font-semibold">
                <Link href="/shop">Shop All Adire</Link>
                <Link href="/types">Learn The Types</Link>
                <Link href="/history">Our History</Link>
                <Link href="/care">How To Care</Link>
                <Link href="/visit">Visit Our Two Shops</Link>
              </div>
            </div>
            <div className="text-sm">
              <div className="font-black text-[#F2C94C] tracking-widest text-xs">CONTACT</div>
              <p className="mt-3 text-white/80">WhatsApp: {SHOP.phone}<br />Email: {SHOP.email}<br />Hours: {SHOP.hours}</p>
              <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="gold-btn inline-block px-5 py-2.5 rounded-full text-sm mt-4">Chat On WhatsApp</a>
            </div>
          </div>
          <div className="border-t border-white/20 text-center text-xs text-white/60 py-4 px-4">© 2026 ADIRE GENERAL • Abeokuta, Ogun State • Adire Was Born Here</div>
        </footer>
      </body>
    </html>
  );
}
