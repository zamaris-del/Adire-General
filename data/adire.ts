// data/adire.ts
// ADIRE GENERAL - One place for everything. Edit here only.

export const SHOP = {
  name: "ADIRE GENERAL",
  tagline: "Everything Adire, In One Place",
  phone: "2348161866717 ", // <-- Change to real WhatsApp number
  instagram: "@adiregeneral",
  hours: "Mon - Sat: 8am - 7pm | Sun: 9:30am - 6pm",
  email: "rajiroqeeb001@gmail.com",
};

export const SHOPS = [
  {
    id: "shop-a",
    label: "Shop A — Market Shop",
    name: "ADIRE GENERAL — Adire Mall Bridge",
    address: "Adire Mall Bridge, Kemta Adire Market, Itoku, Abeokuta, Ogun State",
    description:
      "Our main shop in the market. Come here for quick buying, ready-made pieces, and best prices.",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Adire+Mall+Bridge+Itoku+Abeokuta",
    badge: "MAIN MARKET SHOP",
  },
  {
    id: "shop-b",
    label: "Shop B — Heritage Shop",
    name: "ADIRE GENERAL — Jojolola House",
    address:
      "Chief Mrs Miniyat Jojolola House, Better Life, Kemta, Itoku, Abeokuta, Ogun State",
    description:
      "Our heritage shop. The house of Chief Mrs Miniyat Jojolola Soetan, the woman who started Adire. Come here for the story, the tour, and premium pieces.",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Jojolola+House+Kemta+Itoku+Abeokuta",
    badge: "THE HOUSE WHERE ADIRE WAS BORN",
  },
];

export const ADIRE_TYPES = [
  {
    id: "eleko",
    yoruba: "Adire Eleko",
    meaning: "Painted with Cassava Paste",
    description:
      "The original king. Bold Yoruba symbols painted with cassava paste, then dipped in indigo more than 25 times. Each pattern has a name and a meaning. Ibadandun means 'Ibadan is sweet'.",
    howMade:
      "Cassava paste is painted with feather or stencil, dried, then dipped in indigo.",
    look: "Bold, traditional, deep blue-black",
    durability: 5,
    durabilityText: "5 to 10 years. It becomes more beautiful with age.",
    bestFor: "Owambe, Aso-Ebi, Cultural Events",
    price: "From ₦___ / yard",
    care: [
      "Hand wash only in cold water, inside out.",
      "Wash separately for the first 4 to 5 washes. Some colour will come out. That is normal.",
      "Use mild detergent. No bleach. No bar soap.",
      "Do not soak for more than 2 minutes.",
      "Final rinse: 1 tablespoon white vinegar in 1 gallon of water to set the indigo.",
      "Dry in shade. Do not dry in direct sun.",
      "Iron on reverse side, low heat.",
    ],
  },
  {
    id: "oniko",
    yoruba: "Adire Oniko",
    meaning: "Tied with Raffia",
    description:
      "The everyday star. Cloth is tied with raffia around seeds, stones, or twisted, then dipped in dye. No two pieces are ever the same.",
    howMade: "Tie with raffia, twist, fold, then dye. No wax.",
    look: "Circles, sunburst, marble flow",
    durability: 3,
    durabilityText: "2 to 4 years with gentle care. Less than 1 year if machine washed.",
    bestFor: "Bubu, Kaftan, Casual, Summer Wear",
    price: "From ₦___ / yard",
    care: [
      "Hand wash only in cold water.",
      "Wash alone for first washes. Blue water is normal.",
      "Use mild detergent. No bleach.",
      "Do not wring. Press water out with a towel.",
      "Dry immediately in shade.",
    ],
  },
  {
    id: "alabere",
    yoruba: "Adire Alabere",
    meaning: "Stitched with Needle",
    description:
      "The detailed one. Patterns are stitched with thread, pulled tight, then dyed. After dyeing, the stitches are removed to reveal fine lines.",
    howMade: "Stitch with raffia or thread, pull tight, dye, then unpick.",
    look: "Fine lines, delicate, sharp",
    durability: 4,
    durabilityText: "4 to 7 years with gentle care.",
    bestFor: "Premium Agbada, Special Occasions",
    price: "From ₦___ / yard",
    care: [
      "Hand wash only. Never machine wash.",
      "Cold water. Do not scrub the pattern area.",
      "Mild detergent only. No bleach.",
      "Dry flat in shade. Sun fades indigo.",
      "Iron on reverse side.",
    ],
  },
  {
    id: "batik",
    yoruba: "Yoruba Batik",
    meaning: "Drawn with Wax",
    description:
      "The modern premium. Hot wax is used to draw patterns, then dyed in many colours. Clean lines, many colours, not only indigo.",
    howMade: "Hot wax is drawn, then dyed. Wax is melted off after.",
    look: "Clean lines, sharp designs, many colours",
    durability: 4,
    durabilityText: "4 to 6 years. Wax protects the dye.",
    bestFor: "Corporate Wear, Gown, Shirts",
    price: "From ₦___ / yard",
    care: [
      "Hand wash in cold water. Never use hot water.",
      "Wash separately first time. Small wax may remain.",
      "Mild detergent. No bleach.",
      "Dry in shade.",
      "Iron with a pressing cloth. No direct iron on pattern.",
    ],
  },
];

export const HISTORY = [
  {
    year: "1800s",
    title: "The Beginning in Kemta",
    text: "Adire means Adi (to tie) + Re (to dye). It began in Kemta, Abeokuta, in the compound of Chief Mrs Miniyat Jojolola Soetan, the 2nd Iyalode of Egbaland. She used Teru (local white cloth) and Elu (natural indigo from Saki) to create the first Adire.",
  },
  {
    year: "1900s",
    title: "Mother to Daughter",
    text: "Owo obinrin ni Adire wa — Adire lives in the hands of women. The knowledge passed from mother to daughter, from Alaro (dyers) to Aladire (decorators). More than 2,500 women and men now work in Itoku.",
  },
  {
    year: "1960s",
    title: "Kampala and Batik Arrive",
    text: "Wax and synthetic dyes arrived. Kampala and Batik became popular for their bright colours and faster production. The original three techniques — Oniko, Alabere, Eleko — remained the true Adire.",
  },
  {
    year: "Today",
    title: "Jojolola House",
    text: "ADIRE GENERAL stands in Jojolola House, Better Life, Kemta, Itoku. You are not just entering a shop. You are entering the house where Adire was born. E n le! Welcome home.",
  },
];

export const CARE_RULES = [
  "Fi owo rora we — Wash with gentle hands. No machine wash.",
  "Cold water + mild detergent + shade dry = Your Adire will last.",
  "Wash separately for the first 4 to 5 washes.",
  "No bleach. No hot water. No wringing.",
];

export const PRODUCTS = [
  {
    id: "eleko-yard",
    name: "Adire Eleko — Original Indigo",
    type: "Eleko",
    price: 0,
    priceText: "₦___ / yard",
    description: "Hand-painted cassava paste, dipped 25 times in indigo. The king.",
    tag: "BEST SELLER",
  },
  {
    id: "oniko-yard",
    name: "Adire Oniko — Tied Circles",
    type: "Oniko",
    price: 0,
    priceText: "₦___ / yard",
    description: "Tied with raffia. No two pieces are ever the same.",
    tag: "EVERYDAY",
  },
  {
    id: "alabere-yard",
    name: "Adire Alabere — Stitched Lines",
    type: "Alabere",
    price: 0,
    priceText: "₦___ / yard",
    description: "Fine stitched lines. Premium and delicate.",
    tag: "PREMIUM",
  },
  {
    id: "batik-yard",
    name: "Yoruba Batik — Wax Colour",
    type: "Batik",
    price: 0,
    priceText: "₦___ / yard",
    description: "Clean wax lines. Many colours, not only indigo.",
    tag: "MODERN",
  },
];
