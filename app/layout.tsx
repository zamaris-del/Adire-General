import "./globals.css";
import Link from "next/link";
import { SHOP } from "@/data/adire";

export const metadata = {
  title: "ADIRE GENERAL — Everything Adire, In One Place | Abeokuta",
  description:
    "Adire Eleko, Oniko, Alabere, Batik. Direct from Jojolola House, Kemta, Itoku, Abeokuta — where Adire was born.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* TOP BAR */}
        <div className="bg-[#0A0A0A] text-white text-[11px] md:text-xs py-2 px-3 text-center">
          <span className="text-[#D4A017] font-bold">E N LE! WELCOME HOME</span>
          <span className="hidden md:inline"> • {SHOP.hours} • Itoku, Abeokuta</span>
        </div>
        <div className="adire-rainbow" />

        {/* HEADER */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#1B2A6B] flex items-center justify-center text-white font-black text-lg adire-dot-pattern">
                A
              </div>
              <div className="leading-none">
                <div className="font-black text-lg md:text-xl tracking-tight">
                  ADIRE <span className="text-[#1B2A6B]">GENERAL</span>
                </div>
                <div className="text-[10px] tracking-[0.18em] text-[#D4A017] font-bold">
                  EVERYTHING ADIRE, IN ONE PLACE
                </div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
              <Link href="/shop" className="hover:text-[#1B2A6B]">Shop</Link>
              <Link href="/types" className="hover:text-[#1B2A6B]">Types</Link>
              <Link href="/history" className="hover:text-[#1B2A6B]">History</Link>
              <Link href="/care" className="hover:text-[#1B2A6B]">Care</Link>
              <Link href="/visit" className="hover:text-[#1B2A6B]">Visit Us</Link>
            </nav>

            <a
              href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want to buy Adire. Please help me.")}`}
              target="_blank"
              className="gold-btn px-4 py-2 rounded-full text-sm whitespace-nowrap"
            >
              WhatsApp Us →
            </a>
          </div>

          {/* MOBILE NAV */}
          <div className="md:hidden flex gap-4 overflow-x-auto px-4 pb-2 text-[13px] font-semibold whitespace-nowrap">
            <Link href="/shop">Shop</Link>
            <Link href="/types">Types</Link>
            <Link href="/history">History</Link>
            <Link href="/care">Care</Link>
            <Link href="/visit">Visit Us</Link>
          </div>
        </header>

        <main>{children}</main>

        {/* FOOTER */}
        <footer className="bg-[#0A0A0A] text-white mt-0">
          <div className="adire-rainbow" />
          <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
            <div>
              <div className="font-black text-xl">ADIRE GENERAL</div>
              <p className="text-white/70 text-sm mt-2">
                Everything Adire, In One Place. Direct from Jojolola House — the house where Adire was born.
              </p>
              <p className="text-[#D4A017] text-sm font-bold mt-3">E n le! Welcome home.</p>
            </div>
            <div>
              <div className="font-bold mb-3">Quick Links</div>
              <div className="grid gap-2 text-sm text-white/80">
                <Link href="/shop">Shop Adire</Link>
                <Link href="/types">Types of Adire</Link>
                <Link href="/history">Our History</Link>
                <Link href="/care">How To Care</Link>
                <Link href="/visit">Visit Our Shops</Link>
              </div>
            </div>
            <div>
              <div className="font-bold mb-3">Contact</div>
              <p className="text-sm text-white/80">{SHOP.hours}</p>
              <p className="text-sm text-white/80 mt-1">Itoku, Abeokuta, Ogun State</p>
              <p className="text-sm text-white/80 mt-1">{SHOP.email}</p>
              <a
                href={`https://wa.me/${SHOP.phone}`}
                target="_blank"
                className="inline-block mt-3 gold-btn px-4 py-2 rounded-full text-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
            © {new Date().getFullYear()} ADIRE GENERAL • Kemta, Itoku, Abeokuta • Owo obinrin ni Adire wa
          </div>
        </footer>

        {/* FLOATING WHATSAPP */}
        <a
          href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want to buy Adire.")}`}
          target="_blank"
          className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white w-[56px] h-[56px] rounded-full flex items-center justify-center text-2xl shadow-2xl"
          aria-label="Chat on WhatsApp"
        >
          ✆
        </a>
      </body>
    </html>
  );
}
