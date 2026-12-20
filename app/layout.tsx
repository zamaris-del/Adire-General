import "./globals.css";
import Link from "next/link";
import Nav from "./components/Nav";
import { SHOP } from "@/data/adire";

export const metadata = {
  title: "ADIRE GENERAL — Adire Was Born Here | Kemta, Itoku, Abeokuta",
  description: "Original Adire from Jojolola House. Eleko, Oniko, Alabere.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <div className="eleko-grid text-[#FDF6E3] text-center py-3 px-4">
        <p className="font-royal text-[11px] tracking-[0.25em]">◆ E N LE ◆ &nbsp; WELCOME TO JOJOLOLA HOUSE &nbsp; ◆ &nbsp; WHERE ADIRE WAS BORN</p>
        <p className="font-story italic text-[15px] text-[#E8C84A]">Owo obinrin ni Adire wa — Adire lives in the hands of women</p>
      </div>
      <Nav />
      <main>{children}</main>
      <div className="divider" />
      <footer className="olokun-bg text-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          <div><div className="font-royal font-black text-[22px]">ADIRE <span className="text-[#E8C84A]">GENERAL</span></div><p className="font-story italic text-[18px] text-[#E8C84A] mt-2">“From the compound of Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland.”</p></div>
          <div className="font-royal text-[13px] tracking-wider"><div className="text-[#E8C84A] font-black">EXPLORE THE HOUSE</div><div className="grid gap-2 mt-3"><Link href="/shop">— Shop All Adire</Link><Link href="/types">— Learn The Types</Link><Link href="/history">— Our History</Link><Link href="/care">— How To Care</Link><Link href="/visit">— Visit Our Two Shops</Link></div></div>
          <div><div className="font-royal text-[13px] tracking-wider text-[#E8C84A] font-black">FIND US</div><p className="text-white/80 mt-3">WhatsApp: {SHOP.phone}<br/>Email: {SHOP.email}<br/>Hours: {SHOP.hours}</p><a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="btn-royal mt-4 inline-block">Chat On WhatsApp</a></div>
        </div>
        <div className="border-t border-white/20 text-center text-[13px] text-white/60 py-4">© 2026 ADIRE GENERAL • Abeokuta • Adire Was Born Here</div>
      </footer>
    </body></html>
  );
}
