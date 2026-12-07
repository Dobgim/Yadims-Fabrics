/**
 * The Fabric Guide: practical articles that answer what people in Cameroon
 * search for before they buy cloth. Each one is a page at /guides/[slug].
 *
 * Every shop fact here (yard minimum, swatches, the 72-hour hold, the 30%
 * deposit and twelve-week dye-lot reservation, delivery times) matches the
 * FAQs and policies. Yardage figures are typical ranges, always given with
 * the advice to confirm against the actual style. No dashes in visible text:
 * the owner asked for none.
 */

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: [string, string, string]; rows: [string, string, string][] };
}

export interface Guide {
  slug: string;
  /** Search title, without the brand (the template appends it). */
  title: string;
  /** Visible headline on the page. */
  headline: string;
  titleFr: string;
  description: string;
  /** Short intro under the headline. */
  intro: string;
  /** French summary, for French-speaking searchers. */
  summaryFr: string;
  readMinutes: number;
  published: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Where to send the reader next. */
  cta: { label: string; href: string };
}

export const guides: Guide[] = [
  {
    slug: "how-many-yards-of-fabric",
    title: "How Many Yards of Fabric for a Gown, Kaba or Agbada?",
    headline: "How many yards of fabric do I need?",
    titleFr: "Combien de yards de tissu pour une robe, un kaba ou un agbada ?",
    description:
      "Yardage guide for lace and wedding fabric in Cameroon: how many yards for a gown, kaba, skirt and blouse, men's outfit or agbada, with tips to avoid buying too little.",
    intro:
      "The question we answer most often at the counter. Here are the typical lengths for the styles people sew most in Cameroon, and how to make sure you buy enough the first time.",
    summaryFr:
      "Guide des métrages : combien de yards de dentelle ou de tissu pour une robe longue, un kaba, une jupe et un haut, une tenue homme ou un agbada. Un yard mesure 0,91 m. Envoyez-nous le modèle sur WhatsApp et nous calculons la longueur exacte.",
    readMinutes: 4,
    published: "2026-12-07",
    sections: [
      {
        heading: "First, what is a yard?",
        paragraphs: [
          "A yard is 0.91 metres. Most lace, brocade and wedding fabric in Cameroon is sold by the yard, and we cut in one continuous length, so your tailor never has to work around a join.",
          "Width matters as much as length. Most lace is around 125 to 135 cm wide. A narrower fabric needs more length for the same style, so always tell your tailor the width as well as the yardage.",
        ],
      },
      {
        heading: "Typical yardage by style",
        paragraphs: [
          "These are typical ranges for an adult of average size. Larger sizes, long trains, big sleeves, flared skirts and fabrics with a one-way pattern or border all need more.",
        ],
        table: {
          head: ["Style", "Typical yards", "Notes"],
          rows: [
            ["Short or knee-length dress", "2.5 to 3.5", "More with long sleeves or a full skirt"],
            ["Floor-length gown", "4 to 5", "Mermaid and A-line styles at the top of the range"],
            ["Gown with a train or cape", "5 to 7", "Depends on train length"],
            ["Kaba (long, loose dress)", "4 to 5", "More for very wide sleeves"],
            ["Skirt and blouse", "4 to 5", "Add 2 yards for a matching head tie"],
            ["Wrapper and blouse", "5 to 6", "The wrapper alone is often 2 yards"],
            ["Men's shirt and trousers", "4 to 5", "About 2 yards for the shirt alone"],
            ["Agbada (three pieces)", "8 to 10", "The outer robe takes most of it"],
            ["Child's dress or outfit", "1.5 to 2.5", "Depends on age"],
          ],
        },
      },
      {
        heading: "How to make sure you buy enough",
        list: [
          "Show your tailor the exact style before you buy, and ask them for a yardage in writing.",
          "Add half a yard for safety on any style with a border, scallop edge or large motif that must be centred.",
          "Buy everything at once. A second purchase weeks later can come from a different dye lot, and the colour may not match.",
          "If you are unsure, send us a photo of the style on WhatsApp. We will tell you how many yards to buy for that fabric's width.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many yards of lace for a long gown?",
        a: "Usually 4 to 5 yards for an adult floor-length gown, and 5 to 7 if it has a train or cape. Send us the style and we will confirm for the lace you choose.",
      },
      {
        q: "How many metres is 5 yards?",
        a: "5 yards is about 4.57 metres. One yard is 0.91 metres.",
      },
      {
        q: "What is the smallest length I can buy?",
        a: "One yard for most fabrics at YADIMS. A few premium bolts have a two-yard minimum, which is stated on the fabric's page.",
      },
    ],
    cta: { label: "See our lace and wedding fabrics", href: "/shop" },
  },
  {
    slug: "types-of-lace-fabric",
    title: "Types of Lace Fabric: French, Beaded, Sequin, Tulle & Cord",
    headline: "Types of lace fabric, and which one to choose",
    titleFr: "Les types de dentelle : française, perlée, à sequins, tulle et cordée",
    description:
      "French lace, beaded lace, sequin lace, tulle net lace, cord lace and 3D floral lace explained: how each looks, what it is best for, and how to choose for a wedding or party.",
    intro:
      "Lace is not one fabric but a family of them. Knowing the difference helps you choose the right one for your occasion and your budget, and talk clearly with your tailor.",
    summaryFr:
      "Dentelle française, dentelle perlée, dentelle à sequins, dentelle sur tulle, dentelle cordée et dentelle 3D : à quoi chacune ressemble, pour quelle occasion la choisir, et comment l'entretenir.",
    readMinutes: 5,
    published: "2026-12-07",
    sections: [
      {
        heading: "French lace",
        paragraphs: [
          "A fine, soft lace with a delicate floral pattern on a light net, often with a scalloped edge. It drapes beautifully and suits elegant gowns, church outfits and engagement dresses. Many French laces are finished with small beads or a thread outline.",
        ],
      },
      {
        heading: "Beaded lace",
        paragraphs: [
          "Lace with beads, pearls or stones sewn into the pattern. It catches the light and feels luxurious, which makes it the favourite for brides, mothers of the bride and the main family at a traditional wedding. It is heavier than plain lace, so it suits structured styles.",
        ],
      },
      {
        heading: "Sequin lace",
        paragraphs: [
          "Lace covered with sequins that shimmer as you move. Perfect for evening parties, New Year's Eve and reception outfits. Choose a firm base if the style is fitted.",
        ],
      },
      {
        heading: "Tulle or net lace",
        paragraphs: [
          "Embroidery or appliqué on a fine tulle net. It is light and airy, good for overlays, sleeves, veils and layered skirts. Often combined with a lining in a matching or contrasting colour.",
        ],
      },
      {
        heading: "Cord lace and guipure",
        paragraphs: [
          "Cord lace has a raised outline of thick cord around each motif, giving a bold, textured look. Guipure (sometimes called Swiss or chemical lace) has no net at all: the motifs are joined directly. Both are firm and hold their shape, which makes them popular for kaba, skirt and blouse, and men's outfits.",
        ],
      },
      {
        heading: "3D floral lace",
        paragraphs: [
          "Lace with flowers that stand out from the fabric, often with petals, ribbon work or beads. It is a statement fabric for brides and special guests. Use it where it can be seen, and keep the style simple so the lace does the talking.",
        ],
      },
      {
        heading: "How to choose",
        list: [
          "For the bride or main family: beaded or 3D floral lace.",
          "For guests and aso-ebi groups: French, cord or sequin lace, which look rich and cost less per person.",
          "For hot days and long ceremonies: lighter French or tulle lace.",
          "For fitted or structured styles: cord lace, guipure or beaded lace on a firm base.",
          "Always ask for a close-up video or a swatch: photos rarely show weight and shine accurately.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which lace is best for a wedding in Cameroon?",
        a: "Beaded and 3D floral lace are the most popular for brides and the main family. French, cord and sequin lace are favourites for guests and aso-ebi groups.",
      },
      {
        q: "What is the difference between cord lace and French lace?",
        a: "French lace is fine and soft on a light net. Cord lace has a thick raised cord outlining each motif, so it is bolder, firmer and holds its shape.",
      },
    ],
    cta: { label: "Browse our lace", href: "/shop" },
  },
  {
    slug: "aso-ebi-group-fabric-guide",
    title: "Aso-Ebi Guide: Matching Fabric for Weddings & Family Groups",
    headline: "How to organise aso-ebi and matching family fabric",
    titleFr: "Guide aso-ebi : tissu assorti pour mariage, deuil et famille",
    description:
      "How to organise aso-ebi or matching uniform fabric for a wedding, dot, funeral or family group in Cameroon: headcount, yardage, one dye lot, deposits and delivery.",
    intro:
      "Matching cloth for a group looks wonderful when every piece is the same shade and arrives on time. It goes wrong when fabric is bought in batches. Here is how to get it right.",
    summaryFr:
      "Comment organiser le tissu assorti (aso-ebi, tenue de famille ou d'association) pour un mariage, une dot ou des funérailles : nombre de personnes, métrage, un seul lot de teinture, acompte et livraison partout au Cameroun.",
    readMinutes: 4,
    published: "2026-12-07",
    sections: [
      {
        heading: "1. Fix the headcount and the date",
        paragraphs: [
          "Make a list of everyone who will wear the cloth, then add a few extra pieces for late requests. Work back from the event date: people need their fabric at least two to three weeks before the event to give tailors time, and longer in December when tailors are busiest.",
        ],
      },
      {
        heading: "2. Decide the length per person",
        paragraphs: [
          "Choose one length for everyone so the cutting is simple: commonly 5 yards per woman for a gown or skirt and blouse, and 4 to 5 yards per man. Our yardage guide gives the details for each style.",
        ],
      },
      {
        heading: "3. Buy from one dye lot",
        paragraphs: [
          "This is the step most groups miss. Fabric dyed in different batches can differ in shade, and next to each other in photos the difference shows. Buy the whole quantity at once, from a single lot.",
          "At YADIMS we reserve one dye lot for your group against a 30% deposit and hold it for up to twelve weeks, so members can pay in turn while the cloth stays set aside.",
        ],
      },
      {
        heading: "4. Cut, label and deliver together",
        paragraphs: [
          "Ask for every piece to be cut to the same length and labelled with each person's name. It saves arguments later. We deliver the whole order together: same day in Yaoundé, next day in Douala, and in 2 to 4 working days to every other region.",
        ],
      },
      {
        heading: "Checklist",
        list: [
          "Final headcount plus a few spares",
          "One style length for everyone",
          "One dye lot, bought at once",
          "Deposit paid to hold the lot",
          "Pieces cut, labelled and delivered together",
          "Fabric with members at least two to three weeks before the event",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you hold the fabric while my group pays?",
        a: "Yes. We reserve a single dye lot for up to twelve weeks against a 30% deposit.",
      },
      {
        q: "Do you deliver group orders outside Yaoundé?",
        a: "Yes, to all ten regions of Cameroon: next day in Douala and 2 to 4 working days elsewhere.",
      },
    ],
    cta: { label: "Ask us about a group order", href: "/services#bulk-orders" },
  },
  {
    slug: "christmas-new-year-outfit-fabrics",
    title: "Christmas & New Year Outfit Fabric Ideas in Cameroon",
    headline: "Fabric ideas for Christmas and New Year outfits",
    titleFr: "Idées de tissus pour les tenues de Noël et du Nouvel An",
    description:
      "What fabric to choose for Christmas Day, church, family photos and New Year's Eve parties in Cameroon, and when to order so your tailor finishes in time.",
    intro:
      "December is the busiest month of the year for tailors. Choosing your fabric early is the single best way to wear something new on the 25th and the 31st.",
    summaryFr:
      "Quel tissu choisir pour le jour de Noël, la messe, les photos de famille et la Saint-Sylvestre, et quand commander pour que votre couturier termine à temps.",
    readMinutes: 3,
    published: "2026-12-07",
    sections: [
      {
        heading: "Christmas Day and church",
        paragraphs: [
          "French lace and beaded lace in deep red, wine, emerald green, gold or ivory feel festive without being bridal. A simple kaba or a fitted gown lets the lace shine.",
        ],
      },
      {
        heading: "Family photos and matching outfits",
        paragraphs: [
          "Matching the whole family in one fabric makes beautiful photos. Buy everything from one dye lot so the shades match, and choose a fabric that suits both adults' and children's styles, such as cord lace or brocade.",
        ],
      },
      {
        heading: "New Year's Eve",
        paragraphs: [
          "Sequin lace, tulle with sparkle, and metallic brocade catch the light for the 31st. Gold, silver, black and jewel colours are popular.",
        ],
      },
      {
        heading: "When to order",
        list: [
          "Give your tailor at least one to two weeks in December.",
          "Yaoundé: same-day delivery, so you can order until a few days before.",
          "Douala: next-day delivery.",
          "All other regions: 2 to 4 working days, so order by mid-December for Christmas.",
        ],
      },
    ],
    faqs: [
      {
        q: "What fabric is best for a Christmas outfit?",
        a: "French and beaded lace in red, wine, green, gold or ivory for Christmas Day; sequin lace and metallic brocade for New Year's Eve parties.",
      },
    ],
    cta: { label: "See Christmas fabrics and order-by dates", href: "/christmas" },
  },
  {
    slug: "buy-fabric-online-cameroon",
    title: "How to Buy Fabric Online in Cameroon Safely",
    headline: "How to buy fabric online in Cameroon, safely",
    titleFr: "Comment acheter du tissu en ligne au Cameroun en toute sécurité",
    description:
      "Buying lace or wedding fabric online in Cameroon: how to check the real fabric, avoid surprises, pay with Mobile Money and get it delivered to Douala, Bamenda, Buea or any region.",
    intro:
      "Ordering cloth without touching it can feel risky. These simple checks remove most of the risk, wherever you are in Cameroon.",
    summaryFr:
      "Acheter de la dentelle ou du tissu de mariage en ligne au Cameroun : demandez une vidéo du vrai tissu, un échantillon si la couleur compte, payez par Mobile Money et faites-vous livrer dans les dix régions.",
    readMinutes: 3,
    published: "2026-12-07",
    sections: [
      {
        heading: "Ask for a video of the actual fabric",
        paragraphs: [
          "A short video in daylight shows the shine, the weight and how the fabric moves far better than a photo. Ask for it before you pay. We send close-up photos and video of the exact bolt on WhatsApp.",
        ],
      },
      {
        heading: "Order a swatch when colour matters",
        paragraphs: [
          "Screens change colours, especially whites, ivories and deep reds. For a wedding or a group order, a small swatch is worth the wait. Ours are refunded against your order.",
        ],
      },
      {
        heading: "Confirm the details in writing",
        list: [
          "Fabric name and colour",
          "Length in yards and the fabric's width",
          "Total price including any delivery charge",
          "Delivery town and expected day",
        ],
      },
      {
        heading: "Pay and receive",
        paragraphs: [
          "We accept MTN MoMo, Orange Money and bank transfer everywhere, and cash on delivery in Yaoundé and Douala. Delivery is same day in Yaoundé, next day in Douala, and 2 to 4 working days to every other region.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I pay for fabric with Mobile Money?",
        a: "Yes. We accept MTN MoMo and Orange Money everywhere in Cameroon, plus cash on delivery in Yaoundé and Douala.",
      },
      {
        q: "Do you deliver fabric to Bamenda, Buea and Bafoussam?",
        a: "Yes, to every region of Cameroon in 2 to 4 working days.",
      },
    ],
    cta: { label: "See delivery to your town", href: "/cameroon" },
  },
  {
    slug: "how-to-care-for-lace",
    title: "How to Wash and Care for Lace & Beaded Fabric",
    headline: "How to wash and care for lace and beaded fabric",
    titleFr: "Comment laver et entretenir la dentelle et la dentelle perlée",
    description:
      "Simple care for lace, beaded lace and sequin fabric: washing, drying, ironing and storing so your outfit stays beautiful for years.",
    intro:
      "Good lace can last for many celebrations if it is treated gently. A few habits make all the difference.",
    summaryFr:
      "Entretien de la dentelle, de la dentelle perlée et des tissus à sequins : lavage à la main à l'eau froide, séchage à plat à l'ombre, repassage à l'envers et rangement à plat.",
    readMinutes: 2,
    published: "2026-12-07",
    sections: [
      {
        heading: "Washing",
        list: [
          "Hand wash in cold water with a mild soap. Never use bleach.",
          "Do not rub or wring: press the water out gently.",
          "Beaded and sequin lace: spot clean where you can, or use a dry cleaner you trust.",
        ],
      },
      {
        heading: "Drying",
        list: [
          "Dry flat on a clean towel, in the shade.",
          "Strong sun fades colours and can yellow white lace.",
        ],
      },
      {
        heading: "Ironing",
        list: [
          "Iron on the reverse side, on low heat, with a cloth between the iron and the lace.",
          "Never iron directly over beads or sequins.",
        ],
      },
      {
        heading: "Storing",
        list: [
          "Store flat or rolled, not tightly folded, to avoid creases in the net.",
          "Keep in a cotton bag rather than plastic, away from damp.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I wash beaded lace in a machine?",
        a: "It is safer not to. Hand wash gently in cold water, or use a trusted dry cleaner, and never wring it.",
      },
    ],
    cta: { label: "Shop lace", href: "/shop" },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
