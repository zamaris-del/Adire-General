"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SHOP } from "@/data/adire";

const LINKS = [
  { href: "/", label: "HOME" },
  { href: "/shop", label: "SHOP" },
  { href: "/types", label: "TYPES" },
  { href: "/history", label: "HISTORY" },
  { href: "/care", label: "CARE" },
  { href: "/visit", label: "VISIT" },
];

export default function Nav(){
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF5] border-b-[3px] border-[#060D2E]">
      <div className="max-w-6xl mx-auto px-4 h-[76px] flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-[52px] h-[52px] bg-[#060D2E] text-[#E8C84A] flex items-center justify-center font-royal font-black text-[26px] border-2 border-[#C9A227]">À</div>
          <div className="leading-none">
            <div className="font-royal font-black text-[22px] text-[#060D2E]">ADIRE <span className="text-[#C9A227]">GENERAL</span></div>
            <div className="text-[10px] tracking-[0.3em] font-royal font-bold text-[#1B2A6B] mt-1">KEMTA • ITOKU • ABEOKUTA</div>
          </div>
        </Link>
        <nav className="hidden md:flex gap-1 font-royal text-[13px] font-bold tracking-wider">
          {LINKS.map(l=>{
            const active = path===l.href;
            return <Link key={l.href} href={l.href} className={active ? "bg-[#060D2E] text-[#E8C84A] px-4 py-2.5 border border-[#C9A227]" : "text-[#060D2E] px-4 py-2.5 hover:bg-[#FDF6E3]"}>{l.label}</Link>
          })}
        </nav>
        <a href={`https://wa.me/${SHOP.phone}`} target="_blank" className="btn-royal !py-2.5 !px-4 !text-[12px]">WhatsApp →</a>
      </div>
      <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3 font-royal text-[12px] font-bold">
        {LINKS.map(l=>{
          const active = path===l.href;
          return <Link key={l.href} href={l.href} className={active ? "bg-[#060D2E] text-[#E8C84A] px-4 py-2 whitespace-nowrap border border-[#C9A227]" : "border-2 border-[#060D2E] px-4 py-2 whitespace-nowrap"}>{l.label}</Link>
        })}
      </div>
    </header>
  );
}
