import Link from "next/link";
import { SHOP } from "@/data/adire";

const TIMELINE = [
  {
    year: "1830s",
    title: "1. Abeokuta — Why Adire Started Here",
    text: "The Egba people came to Abeokuta to find safety under Olumo Rock — Abeokuta means 'Under The Rock'. Kemta became one of the first settlements. The women needed cloth. They had cotton, they had skill, they had each other. That is why Adire was born in Kemta, not in Lagos, not in Ibadan. Itoku Market later grew beside Kemta because the Adire trade grew.",
  },
  {
    year: "1800s",
    title: "2. The Woman — Chief Mrs Miniyat Jojolola Soetan",
    text: "Chief Mrs Miniyat Jojolola Soetan was the 2nd Iyalode of Egbaland — the leader of all women. Iyalode means 'Mother of the Town'. She was a trader, a leader, and a mother. In her compound in Kemta, she gathered women, taught them, and protected them. She used Teru (local white cloth) and Elu (natural indigo from Saki) to create the first Adire. Her house — Jojolola House — is still standing today in Better Life, Kemta. That is our Shop B.",
  },
  {
    year: "1800s",
    title: "3. The Meaning — Adi + Re",
    text: "Adire means Adi (to tie) + Re (to dye). It is not one technique. It is three original techniques: Oniko (tied with raffia), Alabere (stitched with needle), Eleko (painted with cassava paste). All three were dipped in Elu, natural indigo, many times until it became deep blue-black.",
  },
  {
    year: "1800s",
    title: "4. The Indigo Trade — Elu From Saki",
    text: "Elu did not come from Abeokuta. It came from Saki, in Oyo State. Traders carried the indigo leaves to Kemta. The women made a pit — a deep hole in the ground, with water, ash, and leaves. The pit was like a living thing. You must feed it, keep it warm, know when it is ready. If you rush it, the colour fails. If you respect it, the colour lasts 10 years. That knowledge was secret, passed from mother to daughter.",
  },
  {
    year: "1900s",
    title: "5. Mother To Daughter — How It Survived",
    text: "Adire was not written in a book. It was taught in the compound. Aladire decorated the cloth. Alaro kept the pit. Owo obinrin ni Adire wa — Adire lives in the hands of women. By the early 1900s, more than 2,500 women and men were working in Itoku. Kemta became the capital of Adire in Yorubaland.",
  },
  {
    year: "1900s",
    title: "6. The Patterns Have Names — Not Just Decoration",
    text: "Every pattern has a proverb. Ibadandun — 'Ibadan is sweet'. Oloba — 'King'. Eyin Oba — 'Behind the King'. Ona — 'The Road'. Ila — 'Lines'. When a woman wore Adire, she was wearing a message. That is why no two Eleko pieces are ever the same. The painter is speaking.",
  },
  {
    year: "1900s",
    title: "7. The Men In Adire",
    text: "Adire lives in the hands of women, but men also helped. Men wove the Teru cloth. Men carried Adire to Lagos, Ibadan, Onitsha, and Ghana. Men built the stalls in Itoku Market. Adire was a family business — women made it, men carried it, everyone ate from it.",
  },
  {
    year: "1900s",
    title: "8. Challenge — British Cloth",
    text: "The British brought cheap factory cloth from Manchester. It was cheaper, whiter, faster. Many weavers lost work. But the women of Kemta did not stop. They used the new white cloth and kept their own designs. They adapted, but they did not surrender.",
  },
  {
    year: "1960s",
    title: "9. Challenge — Synthetic Dyes and Kampala",
    text: "In the 1960s, synthetic dyes arrived — bright red, yellow, green. Much cheaper than Elu. Then came Kampala — wax, bright colours, fast production. Many shops started selling Kampala as 'Adire'. Real Eleko takes days — cassava paste, drying, dipping 25 times. Kampala takes hours. Customers began to ask: 'Why is your own expensive?' The truth: they were not buying the same thing.",
  },
  {
    year: "Today",
    title: "10. Challenge — Machine Prints",
    text: "Today, factories print Adire patterns with machines. It looks like Adire in a photo. But touch it and you know: No hand tie. No hand stitch. No cassava texture. It fades after 3 washes. Our answer is honesty: Machine print lasts 3 months. Hand-made Eleko lasts 5 to 10 years and becomes more beautiful with age. We fight machine print with education, not anger.",
  },
  {
    year: "Today",
    title: "11. Challenge — Indigo Is Dying, Youth Are Leaving",
    text: "Elu is becoming scarce. The pit is hard work. It stains your hands. It smells. Many young girls now want office work, not sun work. If the youth leave, who will tie the next Oniko? Who will paint the next Eleko? Our work is to make Adire proud again — to show that Adire is not 'old woman cloth.' Adire is fashion. Adire is heritage. Adire is business.",
  },
  {
    year: "Today",
    title: "12. Adire Around The World",
    text: "Today, Adire is in Lagos, London, New York, Brazil, and the diaspora. Designers use it for gowns, shirts, bags. Brides choose it for Aso-Ebi. Tourists come to Itoku to see Jojolola House. But the question remains: How do we grow without losing the original? Our answer: We keep the original — Eleko, Oniko, Alabere made by hand in Kemta. We tell the truth. We honour the source. We teach every customer how to wash and keep the cloth.",
  },
];

export default function HistoryPage() {
  return (
    <div>
      <section className="bg-[#0A0A0A] text-white relative overflow-hidden">
        <div className="absolute inset-0 adire-dot-pattern opacity-60" />
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 relative">
          <div className="text-[#D4A017] font-black text-xs tracking-widest">OUR HISTORY • KEMTA, ITOKU</div>
          <h1 className="text-3xl md:text-5xl font-black mt-2 leading-tight max-w-3xl">
            Adire Was Born Here.
            <br />
            <span className="text-[#D4A017]">In This House.</span>
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl leading-relaxed">
            From Abeokuta to the world. From Jojolola&apos;s compound to your wardrobe.
            12 short chapters. Read all of them — then you will know why our Adire is different.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/visit" className="gold-btn px-6 py-3 rounded-full text-sm">Visit Jojolola House →</Link>
            <Link href="/shop" className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm">Shop The Original</Link>
          </div>
        </div>
      </section>
      <div className="adire-rainbow" />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid gap-4">
          {TIMELINE.map((h, i) => (
            <div key={i} className="bg-white rounded-[24px] p-5 md:p-6 card-shadow border border-black/5 flex gap-4">
              <div className="shrink-0 w-[72px] h-[72px] md:w-20 md:h-20 rounded-2xl bg-[#1B2A6B] text-white flex flex-col items-center justify-center text-center px-1">
                <span className="font-black text-[13px] md:text-base leading-none">{h.year}</span>
                <span className="text-[10px] text-white/70 mt-1">PART {i + 1}</span>
              </div>
              <div>
                <h2 className="font-black text-lg md:text-xl">{h.title}</h2>
                <p className="text-sm md:text-base text-black/70 mt-1 leading-relaxed">{h.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF3C4] rounded-[24px] p-6 mt-6 text-center">
          <div className="font-black text-xl md:text-2xl">Owo obinrin ni Adire wa</div>
          <p className="text-black/70 mt-1">Adire lives in the hands of women.</p>
          <p className="text-sm text-black/60 mt-2 max-w-2xl mx-auto leading-relaxed">
            More than 2,500 women and men work in Itoku today. When you buy from ADIRE GENERAL,
            you are supporting the family that started it, and the community that keeps it alive.
          </p>
          <a
            href={`https://wa.me/${SHOP.phone}?text=${encodeURIComponent("E n le! I want to visit Jojolola House and hear the story.")}`}
            target="_blank"
            className="ink-btn inline-block px-6 py-3 rounded-full text-sm mt-4"
          >
            Book A Visit / Tour →
          </a>
        </div>
      </div>
    </div>
  );
}
