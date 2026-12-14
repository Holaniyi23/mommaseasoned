/* ============================================================
   MOMMA SEASONED — SITE CONFIGURATION
   ------------------------------------------------------------
   This is the ONE file the owner edits to update the website:
   phone/WhatsApp number, social links, menu dishes, catering
   services and gallery photos all live here.

   HOW TO ADD A NEW DISH:
   Copy one entry in MENU_ITEMS, change name / description /
   image, and it appears on Home + Services automatically.

   HOW TO REPLACE A PHOTO:
   Change the `image` URL. To use your own photos, upload them
   to the `assets/img/` folder and use e.g. "assets/img/mac.jpg".
   ============================================================ */

export const SITE = {
  businessName: 'Momma Seasoned',
  tagline: 'Great Food. Made Fresh. Served with Love.',
  contactName: 'Melisa Gister',

  /* WhatsApp / phone — digits only for wa.me links, pretty for display */
  whatsappNumber: '12628801470', // country code + number, no "+", no spaces
  phoneDisplay: '(262) 880-1470',
  phoneHref: 'tel:+12628801470',

  /* Social profiles shown on the flyer.
     Edit these URLs to the exact profile links anytime. */
  socials: [
    { platform: 'Facebook', handle: '@MelissaGister', url: 'https://www.facebook.com/MelissaGister' },
    { platform: 'Instagram', handle: '@Mommasasoned2.0', url: 'https://www.instagram.com/mommasasoned2.0' },
    { platform: 'TikTok', handle: '@Mommasasoned.2.0', url: 'https://www.tiktok.com/@Mommasasoned.2.0' },
    { platform: 'Snapchat', handle: '@Mommasasoned', url: 'https://www.snapchat.com/add/Mommasasoned' },
  ],

  /* Fallback photo if any image fails to load */
  fallbackImage:
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
};

/* Helper: build a WhatsApp click-to-chat link with a prefilled message */
export function waLink(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const img = (id, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ============================================================
   FEATURED MENU — dishes from the Momma Seasoned flyer.
   Add / edit / remove entries freely. No prices are shown.
   ============================================================ */
export const MENU_ITEMS = [
  {
    name: 'Smothered Sausage',
    tag: 'House Favorite',
    description:
      'Tender sausage smothered in rich, savory goodness — slow-cooked until every bite is packed with homemade flavor.',
    image: img('1547592180-85f173990554'),
    alt: 'Smothered sausage simmering in a rich homemade sauce',
  },
  {
    name: 'Mac & Cheese',
    tag: 'Crowd Pleaser',
    description:
      'Creamy, cheesy and baked to golden perfection. The comfort-food classic that disappears first from every table.',
    image: img('1608897013039-887f21d8c804'),
    alt: 'Baked mac and cheese with a golden cheesy top',
  },
  {
    name: 'Collard Greens',
    tag: 'Made with Love',
    description:
      'Seasoned greens cooked low and slow with that down-home flavor — just like Momma makes them.',
    image: img('1512621776951-a57141f2eefd'),
    alt: 'Fresh seasoned collard greens, a homemade comfort dish',
  },
  {
    name: 'Peach Cobbler',
    tag: 'Sweet Finish',
    description:
      'Sweet, juicy peaches under a buttery golden crust. A warm, sweet ending your guests will talk about for days.',
    image: img('1565958011703-44f9829ba187'),
    alt: 'Peach cobbler dessert with a golden baked crust',
  },
];

/* ============================================================
   CATERING SERVICES — shown on Home (chips) & Services page.
   ============================================================ */
export const SERVICES = [
  {
    name: 'Birthday Parties',
    description: 'Make the birthday table the main attraction — homemade favorites your guests will keep going back for.',
    image: img('1530103862676-de8c9debad1d', 800),
  },
  {
    name: 'Family Reunions',
    description: 'Big flavor for the whole family. Plentiful trays, familiar dishes, and food that brings everybody together.',
    image: img('1511795409834-ef04bbd61622', 800),
  },
  {
    name: 'Church Events',
    description: 'Dependable, heartfelt catering for church gatherings, fellowships and community celebrations.',
    image: img('1555244162-803834f70033', 800),
  },
  {
    name: 'Baby Showers',
    description: 'Sweet welcomes deserve sweet spreads — warm, home-style dishes to celebrate the little one on the way.',
    image: img('1551024506-0bccd828d307', 800),
  },
  {
    name: 'Graduations',
    description: 'Honor the achievement with a spread worth remembering — fresh, filling and made from scratch.',
    image: img('1414235077428-338989a2e8c0', 800),
  },
  {
    name: 'Holiday Parties',
    description: 'Seasonal comfort food with bold homemade flavor, so you can enjoy the holiday instead of cooking through it.',
    image: img('1509440159596-0249088772ff', 800),
  },
  {
    name: 'Corporate Lunches',
    description: 'Professional, on-time lunch catering for teams — hearty homemade meals that keep everyone happy and fueled.',
    image: img('1552566626-52f8b828add9', 800),
  },
  {
    name: 'Weddings',
    description: 'Your celebration deserves food made with love. Work with Momma Seasoned on a custom menu for your big day.',
    image: img('1519225421980-715cb0215aed', 800),
  },
  {
    name: 'Other Special Occasions',
    description: 'Anniversaries, retirements, reunions of every kind — if you are gathering people, Momma brings the flavor.',
    image: img('1476224203421-9ac39bcb3327', 800),
  },
];

/* ============================================================
   GALLERY — replace these URLs with real Momma Seasoned photos
   (assets/img/your-photo.jpg) as they become available.
   Captions are kept honest: these are presentation photos.
   ============================================================ */
export const GALLERY_ITEMS = [
  { image: img('1544025162-d76694265947', 1100), caption: 'Hearty, slow-cooked favorites', alt: 'Slow-cooked ribs with homemade seasoning' },
  { image: img('1608897013039-887f21d8c804', 1100), caption: 'Mac & Cheese — baked golden', alt: 'Baked mac and cheese ready to serve' },
  { image: img('1555244162-803834f70033', 1100), caption: 'Catering trays, ready to serve', alt: 'Catering buffet trays set up for an event' },
  { image: img('1547592180-85f173990554', 1100), caption: 'Smothered & seasoned to perfection', alt: 'Hearty smothered dish simmering in a pot' },
  { image: img('1511795409834-ef04bbd61622', 1100), caption: 'Gathered around good food', alt: 'Family-style table set for a celebration meal' },
  { image: img('1512621776951-a57141f2eefd', 1100), caption: 'Greens, seasoned with love', alt: 'Fresh seasoned greens prepared homemade' },
  { image: img('1562967914-608f82629710', 1100), caption: 'Golden, crispy & fresh from the kitchen', alt: 'Freshly cooked golden chicken' },
  { image: img('1555939594-58d7cb561ad1', 1100), caption: 'Hot off the grill', alt: 'Food grilling fresh for an event' },
  { image: img('1565958011703-44f9829ba187', 1100), caption: 'Peach Cobbler — the sweet finish', alt: 'Peach cobbler dessert, golden and sweet' },
  { image: img('1551024506-0bccd828d307', 1100), caption: 'Something sweet to end the night', alt: 'Homemade dessert served fresh' },
  { image: img('1432139555190-58524dae6a55', 1100), caption: 'Plated with care', alt: 'Dish carefully plated before serving' },
  { image: img('1519225421980-715cb0215aed', 1100), caption: 'Celebrations worth savoring', alt: 'Elegantly set celebration table' },
];

/* Hero photography (replace with real Momma Seasoned photos anytime) */
export const HERO_IMAGES = {
  main: img('1544025162-d76694265947', 1200),
  smallTop: img('1608897013039-887f21d8c804', 600),
  smallBottom: img('1512621776951-a57141f2eefd', 600),
  about: img('1495521821757-a1efb6729352', 1200),
  aboutSecond: img('1466637574441-749b8f19452f', 900),
  custom: img('1555244162-803834f70033', 1200),
};
