/**
 * The ten regions of Cameroon, one landing page each at `/cameroon/[slug]`.
 *
 * The shop has one counter — Tam-Tam, Yaoundé — and delivers everywhere else.
 * These pages say exactly that: they are "fabric delivered to Douala" pages,
 * not pretend branches. Every delivery and payment promise here comes from the
 * shipping policy (`src/data/legal.ts`): Yaoundé same day, Douala next day,
 * everywhere else two to four working days; cash on delivery only in Yaoundé
 * and Douala, mobile money and bank transfer everywhere. Do not add a promise
 * the policy does not make.
 */

export type DeliveryTier = "same-day" | "next-day" | "standard";

export interface Location {
  slug: string;
  city: string;
  /** Plain-ASCII spelling people also type ("Yaounde", "Ngaoundere"). */
  cityAscii: string;
  region: string;
  regionFr: string;
  /** Other towns in the region the page should answer for. */
  towns: string[];
  /** Mostly French-speaking (true) or English-speaking (false) region. */
  francophone: boolean;
  tier: DeliveryTier;
  /** Search title, without the brand (the layout template appends it). */
  title: string;
  description: string;
  /** One paragraph, specific to the place. */
  intro: string;
  /** The same idea in French, for the French-speaking searcher. */
  introFr: string;
  /** What people there most often buy cloth for. */
  occasions: string;
  /** A note that only applies to this region, if any. */
  note?: string;
}

export const deliveryCopy: Record<
  DeliveryTier,
  { label: string; labelFr: string; detail: string; cashOnDelivery: boolean }
> = {
  "same-day": {
    label: "Same-day delivery",
    labelFr: "Livraison le jour même",
    detail: "Ordered in opening hours, delivered the same working day across Yaoundé.",
    cashOnDelivery: true,
  },
  "next-day": {
    label: "Next-day delivery",
    labelFr: "Livraison le lendemain",
    detail: "Confirmed today, delivered in Douala the next working day.",
    cashOnDelivery: true,
  },
  standard: {
    label: "2–4 working days",
    labelFr: "2 à 4 jours ouvrables",
    detail: "Sent from Yaoundé and delivered in two to four working days.",
    cashOnDelivery: false,
  },
};

export const locations: Location[] = [
  {
    slug: "yaounde",
    city: "Yaoundé",
    cityAscii: "Yaounde",
    region: "Centre",
    regionFr: "Centre",
    towns: ["Mbalmayo", "Obala", "Mfou", "Soa", "Nanga-Eboko"],
    francophone: true,
    tier: "same-day",
    title: "Fabric Shop in Yaoundé – Same-Day Delivery to Every Quartier",
    description:
      "Lace, bridal lace, brocade and aso-ebi from our shop at Tam-Tam, Yaoundé. Same-day delivery to Bastos, Mendong, Biyem-Assi, Odza and every quartier.",
    intro:
      "Our only shop is here, at Tam-Tam opposite Bali Hotel. Come in and handle the lace before you buy, or send us a WhatsApp message and we deliver the same working day anywhere in Yaoundé — Bastos, Biyem-Assi, Mvog-Mbi, Emana, Nkolbisson, Odza, Mendong and beyond.",
    introFr:
      "Notre boutique de tissus se trouve à Tam-Tam, en face de l'Hôtel Bali. Dentelle perlée, dentelle de mariage, brocart et tissus aso-ebi — venez toucher le tissu, ou commandez sur WhatsApp et recevez-le le jour même partout à Yaoundé.",
    occasions:
      "Weddings and traditional weddings (la dot), church celebrations, graduations, office parties and the end-of-year season.",
  },
  {
    slug: "douala",
    city: "Douala",
    cityAscii: "Douala",
    region: "Littoral",
    regionFr: "Littoral",
    towns: ["Edéa", "Nkongsamba", "Loum", "Mbanga", "Manjo"],
    francophone: true,
    tier: "next-day",
    title: "Lace & Wedding Fabrics in Douala – Next-Day Delivery",
    description:
      "Buy luxury lace, beaded bridal lace, brocade and aso-ebi fabric in Douala. Order on WhatsApp, delivered next day — cash on delivery or Mobile Money.",
    intro:
      "Douala customers order from our Yaoundé shop over WhatsApp and receive their cloth the next working day — Akwa, Bonapriso, Bonanjo, Makepe, Bonamoussadi, Kotto, Logpom, Bépanda, Deido or PK. You can pay cash when it arrives, or by Mobile Money.",
    introFr:
      "Vous cherchez de la dentelle ou du tissu de mariage à Douala ? Commandez sur WhatsApp et recevez votre tissu dès le lendemain, avec paiement à la livraison ou par Mobile Money / Orange Money.",
    occasions:
      "Weddings and dot ceremonies, family uniform cloth for celebrations, church events and the festive season.",
  },
  {
    slug: "buea",
    city: "Buea",
    cityAscii: "Buea",
    region: "South-West",
    regionFr: "Sud-Ouest",
    towns: ["Limbe", "Kumba", "Tiko", "Mutengene", "Mamfe"],
    francophone: false,
    tier: "standard",
    title: "Lace & Wedding Fabric in Buea, Limbe & Kumba – Delivered",
    description:
      "Luxury lace, beaded bridal lace, brocade and aso-ebi fabric delivered to Buea, Limbe, Kumba and Tiko in 2–4 working days. Order on WhatsApp, pay by Mobile Money.",
    intro:
      "From Molyko and Great Soppo to Limbe, Mutengene, Tiko and Kumba, we send cloth from our Yaoundé shop to the whole South-West. Send us a photo of the style you want on WhatsApp, we suggest the right fabric and quantity, and it reaches you in two to four working days.",
    introFr:
      "Dentelle, brocart et tissus de mariage livrés à Buea, Limbé, Kumba et Tiko en 2 à 4 jours ouvrables. Commande sur WhatsApp, paiement par Mobile Money.",
    occasions:
      "Weddings, traditional marriages, njangi and association uniforms, graduation ceremonies and Christmas.",
    note: "Road travel in parts of the South-West can be slower than usual. We tell you the expected arrival day before you pay.",
  },
  {
    slug: "bamenda",
    city: "Bamenda",
    cityAscii: "Bamenda",
    region: "North-West",
    regionFr: "Nord-Ouest",
    towns: ["Kumbo", "Ndop", "Wum", "Nkambe", "Mbengwi"],
    francophone: false,
    tier: "standard",
    title: "Lace & Wedding Fabric in Bamenda – Delivered from Yaoundé",
    description:
      "Order luxury lace, beaded bridal lace, brocade and aso-ebi fabric to Bamenda, Kumbo and Ndop. Delivered in 2–4 working days — order on WhatsApp.",
    intro:
      "Bamenda customers — Commercial Avenue, Nkwen, Mile 4, Up Station, Bambili and beyond — order from us on WhatsApp and receive their cloth in two to four working days. We also send to Kumbo, Ndop, Wum and Nkambe. Ask us for photos and video of any bolt before you decide.",
    introFr:
      "Dentelle, brocart et tissus de mariage livrés à Bamenda et dans le Nord-Ouest en 2 à 4 jours ouvrables. Commandez sur WhatsApp.",
    occasions:
      "Weddings, traditional marriages, death celebrations, njangi and family uniform cloth, and Christmas.",
    note: "Road travel in parts of the North-West can be slower than usual. We tell you the expected arrival day before you pay.",
  },
  {
    slug: "bafoussam",
    city: "Bafoussam",
    cityAscii: "Bafoussam",
    region: "West",
    regionFr: "Ouest",
    towns: ["Dschang", "Mbouda", "Foumban", "Bangangté", "Bafang"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Bafoussam – Lace & Wedding Fabric",
    description:
      "Dentelle perlée, brocart et tissus aso-ebi livrés à Bafoussam, Dschang, Mbouda et Foumban en 2 à 4 jours. Lace and wedding fabric delivered — order on WhatsApp.",
    intro:
      "We deliver lace, brocade and matched party cloth from our Yaoundé shop to Bafoussam, Dschang, Mbouda, Bangangté, Bafang and Foumban in two to four working days. For family and group orders we hold one dye lot so every piece matches.",
    introFr:
      "Vous cherchez un magasin de tissus à Bafoussam ? Nous livrons dentelle, brocart et tissus pour uniformes de famille depuis Yaoundé en 2 à 4 jours ouvrables, avec le même lot de teinture pour toute la famille.",
    occasions:
      "Funerals and celebrations of life, family and association uniform cloth, weddings, dot ceremonies and the festive season.",
  },
  {
    slug: "ngaoundere",
    city: "Ngaoundéré",
    cityAscii: "Ngaoundere",
    region: "Adamawa",
    regionFr: "Adamaoua",
    towns: ["Meiganga", "Tibati", "Banyo", "Tignère"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Ngaoundéré – Lace Fabric Delivered",
    description:
      "Dentelle, brocart et tissus de mariage livrés à Ngaoundéré, Meiganga et Tibati en 2 à 4 jours. Lace and brocade fabric delivered from Yaoundé — order on WhatsApp.",
    intro:
      "Customers in Ngaoundéré and across the Adamawa — Meiganga, Tibati, Banyo — order lace and brocade from our Yaoundé shop and receive it in two to four working days. Send us the style and we tell you the exact length to buy.",
    introFr:
      "Dentelle, brocart et tissus de cérémonie livrés à Ngaoundéré et dans l'Adamaoua en 2 à 4 jours ouvrables. Commandez sur WhatsApp, payez par Mobile Money.",
    occasions: "Weddings, family celebrations, Ramadan and Tabaski outfits, and end-of-year parties.",
  },
  {
    slug: "garoua",
    city: "Garoua",
    cityAscii: "Garoua",
    region: "North",
    regionFr: "Nord",
    towns: ["Guider", "Figuil", "Pitoa", "Poli", "Tcholliré"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Garoua – Lace & Brocade Delivered",
    description:
      "Dentelle, brocart et tissus de mariage livrés à Garoua et Guider en 2 à 4 jours ouvrables. Lace and brocade fabric delivered from Yaoundé — order on WhatsApp.",
    intro:
      "We deliver lace, brocade and wedding cloth to Garoua, Guider, Pitoa and the rest of the North region in two to four working days. Ask for photos and video of any bolt on WhatsApp before you buy.",
    introFr:
      "Dentelle, brocart et tissus de mariage livrés à Garoua et dans le Nord en 2 à 4 jours ouvrables. Commande et conseils sur WhatsApp.",
    occasions: "Weddings, Ramadan and Tabaski outfits, family ceremonies and end-of-year celebrations.",
  },
  {
    slug: "maroua",
    city: "Maroua",
    cityAscii: "Maroua",
    region: "Far North",
    regionFr: "Extrême-Nord",
    towns: ["Kousséri", "Mokolo", "Yagoua", "Mora", "Kaélé"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Maroua – Lace & Brocade Delivered",
    description:
      "Dentelle, brocart et tissus de cérémonie livrés à Maroua, Kousséri et Yagoua en 2 à 4 jours. Lace and brocade fabric delivered from Yaoundé — order on WhatsApp.",
    intro:
      "Customers in Maroua and across the Far North — Kousséri, Mokolo, Yagoua, Kaélé — order from us on WhatsApp and receive their cloth in two to four working days. We confirm the arrival day before you pay.",
    introFr:
      "Dentelle, brocart et tissus de cérémonie livrés à Maroua et dans l'Extrême-Nord en 2 à 4 jours ouvrables. Commande sur WhatsApp, paiement par Mobile Money.",
    occasions: "Weddings, Ramadan and Tabaski outfits, family ceremonies and end-of-year celebrations.",
  },
  {
    slug: "bertoua",
    city: "Bertoua",
    cityAscii: "Bertoua",
    region: "East",
    regionFr: "Est",
    towns: ["Batouri", "Abong-Mbang", "Yokadouma", "Bélabo"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Bertoua – Lace & Wedding Fabric",
    description:
      "Dentelle perlée, brocart et tissus de mariage livrés à Bertoua, Batouri et Abong-Mbang en 2 à 4 jours. Lace and wedding fabric delivered — order on WhatsApp.",
    intro:
      "We send lace, brocade and wedding cloth from Yaoundé to Bertoua, Batouri, Bélabo and Abong-Mbang in two to four working days. Tell us the style and the number of people, and we work out the yardage.",
    introFr:
      "Dentelle, brocart et tissus de mariage livrés à Bertoua et dans l'Est en 2 à 4 jours ouvrables. Commandez sur WhatsApp.",
    occasions: "Weddings, dot ceremonies, church celebrations, family uniforms and the festive season.",
  },
  {
    slug: "ebolowa",
    city: "Ebolowa",
    cityAscii: "Ebolowa",
    region: "South",
    regionFr: "Sud",
    towns: ["Kribi", "Sangmélima", "Ambam", "Lolodorf"],
    francophone: true,
    tier: "standard",
    title: "Tissus & Dentelle à Ebolowa, Kribi & Sangmélima",
    description:
      "Dentelle, brocart et tissus de mariage livrés à Ebolowa, Kribi et Sangmélima en 2 à 4 jours. Lace and wedding fabric delivered from Yaoundé — order on WhatsApp.",
    intro:
      "We deliver lace, brocade and wedding cloth to Ebolowa, Kribi, Sangmélima and Ambam in two to four working days. For weddings and family events we hold one dye lot so every guest's cloth matches.",
    introFr:
      "Dentelle, brocart et tissus de mariage livrés à Ebolowa, Kribi et Sangmélima en 2 à 4 jours ouvrables. Commande sur WhatsApp, paiement par Mobile Money.",
    occasions: "Weddings, dot ceremonies, family uniforms, holidays in Kribi and the festive season.",
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

/** Questions a customer in this place actually asks, answered from the policy. */
export function locationFaqs(location: Location): { q: string; a: string }[] {
  const delivery = deliveryCopy[location.tier];
  const towns = location.towns.join(", ");
  const local = location.tier === "same-day";

  return [
    {
      q: local
        ? `Where is your fabric shop in ${location.city}?`
        : `Do you have a fabric shop in ${location.city}?`,
      a: local
        ? "Our shop is at Tam-Tam, opposite Bali Hotel, Yaoundé. It is open Monday to Friday 8:00–18:30 and Saturday 8:00–19:00."
        : `Our shop is in Yaoundé (Tam-Tam, opposite Bali Hotel), and we deliver to ${location.city}. Most customers in the ${location.region} order on WhatsApp: we send photos and video of the fabric, confirm the price, and dispatch it.`,
    },
    {
      q: `How long does fabric delivery to ${location.city} take?`,
      a: `${delivery.detail} Any delivery charge is confirmed on WhatsApp before you pay.`,
    },
    {
      q: `How do I pay from ${location.city}?`,
      a: delivery.cashOnDelivery
        ? "Cash on delivery, Mobile Money (MTN MoMo or Orange Money) or bank transfer."
        : "By Mobile Money (MTN MoMo or Orange Money) or bank transfer, once we have confirmed the fabric, the length and the delivery charge with you on WhatsApp.",
    },
    {
      q: `Do you also deliver to ${towns}?`,
      a: `Yes. We deliver everywhere in the ${location.region} region and across all ten regions of Cameroon. Tell us your town on WhatsApp and we confirm the delivery day.`,
    },
    {
      q: "Can I see the fabric before I buy?",
      a: "Yes. Ask on WhatsApp and we send close-up photos and a short video of the actual bolt. We can also post swatches anywhere in Cameroon.",
    },
    {
      q: "Can you supply matching fabric for a wedding or family group?",
      a: "Yes. Tell us the number of people and the date. We reserve one dye lot so every piece matches, cut consistent lengths, and send the whole order together.",
    },
  ];
}

/**
 * Yaoundé quartiers, for the "where are you?" picker and the Yaoundé page.
 * Every one is served the same way — same-day delivery from Tam-Tam — so they
 * are listed on one strong page rather than spun into near-identical pages,
 * which search engines treat as doorway spam.
 */
export const yaoundeQuartiers = [
  "Acacias",
  "Ahala",
  "Awae",
  "Bastos",
  "Biyem-Assi",
  "Briqueterie",
  "Centre-ville",
  "Cité Verte",
  "Damas",
  "Efoulan",
  "Ekounou",
  "Elig-Edzoa",
  "Elig-Essono",
  "Emana",
  "Emombo",
  "Essos",
  "Etoa-Meki",
  "Etoudi",
  "Etoug-Ebé",
  "Golf",
  "Jouvence",
  "Kondengui",
  "Madagascar",
  "Mballa II",
  "Melen",
  "Mendong",
  "Messa",
  "Messassi",
  "Mfandena",
  "Mimboman",
  "Mokolo",
  "Mvan",
  "Mvog-Ada",
  "Mvog-Atangana Mballa",
  "Mvog-Betsi",
  "Mvog-Mbi",
  "Mvolyé",
  "Ngoa-Ekellé",
  "Ngousso",
  "Nkolbisson",
  "Nkoldongo",
  "Nkolmesseng",
  "Nkomo",
  "Nlongkak",
  "Nsam",
  "Nsimeyong",
  "Obili",
  "Obobogo",
  "Odza",
  "Olembe",
  "Omnisport",
  "Oyom-Abang",
  "Santa Barbara",
  "Simbock",
  "Tam-Tam",
  "Tsinga",
] as const;
