import Link from "next/link";
import { PRODUCTS, SHOP } from "@/data/adire";

export default function Home(){
  const featured = PRODUCTS.slice(0,3);
  return <div>
    {/* HERO — LIKE ENTERING THE DYE PIT */}
    <section className="eleko-grid text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <span className="old-label">◆ KEMTA • ITOKU • ABEOKUTA • CIRCA 1900s ◆</span>
        <h1 className="font-royal font-black text-[42px] leading-[0.95] md:text-[68px] mt-5">ADIRE<br/><span className="text-[#E8C84A]">WAS BORN</span><br/>HERE.</h1>
        <p className="font-story text-[21px] md:text-[24px] leading-snug max-w-2xl mt-5 text-white/90">In this house. In this compound. By the hands of Chief Mrs Miniyat Jojolola Soetan, 2nd Iyalode of Egbaland. Before it was fashion, it was a language.</p>
        <p className="proverb !text-[#E8C84A] mt-4">“Adi — to tie. Re — to dye. Àdìrẹ — the cloth that is tied and dyed.”</p>
        <div className="flex flex-wrap gap-3 mt-6"><Link href="/shop" className="btn-royal">Enter The Shop →</Link><Link href="/history" className="btn-indigo">Read Our History</Link></div>
        <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl font-royal text-center">
          <div className="bg-white/10 border border-white/30 p-3"><div className="text-[22px] font-black">25+</div><div className="text-[10px] tracking-widest">DIPS IN INDIGO</div></div>
          <div className="bg-white/10 border border-white/30 p-3"><div className="text-[22px] font-black">6</div><div className="text-[10px] tracking-widest">GENERATIONS</div></div>
          <div className="bg-white/10 border border-white/30 p-3"><div className="text-[22px] font-black">2</div><div className="text-[10px] tracking-widest">SHOPS IN ITOKU</div></div>
        </div>
      </div>
    </section>
    <div className="divider" />

    {/* TIMELINE — TRAVEL BACK IN TIME */}
    <section className="max-w-6xl mx-auto px-4 py-10">
      <span className="old-label">◆ THE JOURNEY ◆</span>
      <h2 className="font-royal font-black text-[30px] md:text-[36px] mt-4">Travel Back To The Early Years</h2>
      <div className="grid md:grid-cols-4 gap-4 mt-6">
        {[
          ["1800s","The Dye Pit","Elu leaf is fermented in clay pots sunk in the earth. Alaro — the dyer — guards the vat."],
          ["1900s","Jojolola House","Chief Jojolola Soetan begins Adire in Kemta. Itoku becomes the busiest textile market in West Africa."],
          ["1910","Eleko Is Born","Cassava paste, chicken feather, calabash and tin stencil. Patterns are painted, not printed."],
          ["Today","You Are Here","Six generations later, the same house still dyes, still paints, still teaches."],
        ].map(([y,t,d])=>(
          <div key={y} className="teru-paper p-5"><div className="font-royal font-black text-[#C9A227] text-[28px]">{y}</div><div className="font-royal font-black text-[17px] mt-1">{t}</div><p className="text-[17px] leading-snug mt-2">{d}</p></div>
        ))}
      </div>
    </section>

    {/* MOTIFS — EVERY PATTERN HAS A NAME */}
    <section className="olokun-bg text-white py-10">
      <div className="max-w-6xl mx-auto px-4">
        <span className="old-label !bg-[#E8C84A] !text-[#060D2E]">◆ EVERY PATTERN HAS A NAME ◆</span>
        <h2 className="font-royal font-black text-[30px] mt-4">This Is Not Decoration. This Is Writing.</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {[
            ["◎","OLOKUN","Goddess of the sea. Wealth, mystery, depth."],
            ["◉","SUNBEBE","Lifting of the beads. Royalty, honour."],
            ["◇","IBADANDUN","Ibadan is sweet. Pride in home."],
            ["✦","ORITA","Crossroads. The choices of life."],
            ["⬢","ODODO","Flower. Beauty, new life."],
            ["〜","EJO","Snake. Change, protection."],
            ["◈","SUNBEBE","Beads of the king."],
            ["⬣","IGI IYE","Tree of life. Growth."],
          ].map(([s,n,d])=>(
            <div key={n+s} className="border border-[#E8C84A]/50 bg-white/5 p-4 text-center"><div className="text-[32px] text-[#E8C84A]">{s}</div><div className="font-royal font-black text-[14px] tracking-widest mt-1">{n}</div><p className="text-[15px] text-white/75 leading-snug mt-1">{d}</p></div>
          ))}
        </div>
        <Link href="/types" className="btn-royal mt-6 inline-block">Learn All Types →</Link>
      </div>
    </section>

    {/* SHOP PREVIEW */}
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-end justify-between"><div><span className="old-label">◆ FROM THE HOUSE ◆</span><h2 className="font-royal font-black text-[30px] mt-3">Cloth From The Original House</h2></div><Link href="/shop" className="hidden md:inline-block font-royal font-bold text-[13px] underline">VIEW ALL →</Link></div>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {featured.map(p=>(
          <div key={p.id} className="eleko-panel card-shadow overflow-hidden">
            <div className="oniko-bg h-[180px] flex items-center justify-center"><span className="bg-[#FFFDF5] px-4 py-2 font-royal font-black text-[13px] tracking-widest">{p.type.toUpperCase()}</span></div>
            <div className="p-5"><h3 className="font-royal font-black text-[20px]">{p.name}</h3><p className="text-[17px] leading-snug mt-1 text-black/70 line-clamp-2">{p.description}</p><div className="flex justify-between items-center mt-4"><span className="font-royal font-black">₦{p.price.toLocaleString()}</span><a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent(`E n le! I want ${p.name}`)}`} target="_blank" className="btn-indigo !py-2 !px-3 !text-[11px]">Order →</a></div></div>
          </div>
        ))}
      </div>
      <Link href="/shop" className="btn-clay mt-6 inline-block w-full text-center md:w-auto">See All Cloth In The Shop</Link>
    </section>

    {/* VISIT */}
    <section className="max-w-6xl mx-auto px-4 pb-12">
      <div className="teru-paper p-6 md:p-8 text-center">
        <span className="old-label">◆ JOJOLOLA HOUSE TOUR ◆</span>
        <h2 className="font-royal font-black text-[28px] mt-4">Come And See Where It Began</h2>
        <p className="font-story text-[20px] max-w-2xl mx-auto mt-2">See the indigo pit. Hear the story from the family. Touch the cassava paste. This is not a shop visit. It is a return home.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-5"><Link href="/visit" className="btn-indigo">Plan Your Visit</Link><a href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want to book a Jojolola House tour.")}`} target="_blank" className="btn-royal">Book A Tour →</a></div>
      </div>
    </section>
  </div>;
}
