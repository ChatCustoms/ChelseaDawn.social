/**
 * ─────────────────────────────────────────────────────────────
 *  THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE THE SITE.
 * ─────────────────────────────────────────────────────────────
 *  • Add a social:  copy a line in `socials` and change it.
 *  • Add a pin tracker: see the steps above the `products` list.
 *  • Anything marked TODO is a placeholder waiting for real info.
 *
 *  Order in these lists = order on the page.
 */

import type { Platform } from './lib/icons';

// ── Site / SEO ──────────────────────────────────────────────
export const site = {
  url: 'https://chelseadawn.social',
  title: 'Chelsea Dawn',
  description: 'Free printable pin trackers, TikTok, Facebook and more from Chelsea Dawn.',
};

// ── Home page header + About Me page ────────────────────────
export const profile = {
  name: 'Chelsea Dawn',
  topics: ['Disney', 'Pin Trackers', 'Travel', 'Family Life'], // small line under the logo
  tagline: 'Sunsets, sea turtles & a little everyday magic',
  photo: 'chelsea.jpg', // file in src/assets/profile/ (square, 400×400 or larger)
  photoAlt: 'Chelsea Dawn with long dark hair and a cream knit scarf',
  // About Me page. Each line in quotes is one paragraph.
  // TODO: swap in her own words whenever she's ready.
  about: [
    "Hi, I'm Chelsea! I love sea turtles, the beach, sunsets and all things Disney.",
    'I make free printable pin trackers for fellow collectors, and I share them all right here.',
  ],
};

// ── Travel & Adventures page ────────────────────────────────
export const travel = {
  intro: 'Travel stories and tips are on the way! Until then, come along with me on TikTok and Facebook.',
  // Each entry becomes a card. `url` is optional (a TikTok video, for example):
  //   { title: 'Our beach weekend', text: 'A few favorite moments.', url: 'https://www.tiktok.com/...' },
  posts: [] as { title: string; text: string; url?: string }[],
};

// ── Socials ─────────────────────────────────────────────────
// `platform` picks the icon: instagram | tiktok | youtube | pinterest |
//   facebook | threads | x | website | email
// Each one becomes a big button on the home page.
export type Social = {
  platform: Platform;
  label: string; // shown on the big button, e.g. "Follow on Instagram"
  handle: string; // small pink text under the label, e.g. "@chelseadawn"
  url: string;
};

export const socials: Social[] = [
  { platform: 'tiktok', label: 'Follow on TikTok', handle: '@chelsea_dawn_89', url: 'https://www.tiktok.com/@chelsea_dawn_89' },
  { platform: 'facebook', label: 'Join on Facebook', handle: 'Disney Pin Collectors & More', url: 'https://www.facebook.com/profile.php?id=61593478574372' },

  // Not on the page yet. Fill in and remove the `//` to turn one on.
  // { platform: 'instagram', label: 'Instagram', handle: '@TODO', url: 'https://instagram.com/TODO' },
  // { platform: 'youtube', label: 'YouTube', handle: 'Latest videos', url: 'https://youtube.com/@TODO' },
  // { platform: 'pinterest', label: 'Pinterest', handle: '@TODO', url: 'https://pinterest.com/TODO' },
];

// ── Pin trackers ────────────────────────────────────────────
// The filter buttons. Each one is also its own page you can share,
// e.g. chelseadawn.social/pin-trackers/star-wars
export const categories = [
  { id: 'parks', label: 'Disney Parks', icon: 'castle' },
  { id: 'cruise', label: 'Cruise Line', icon: 'ship' },
  { id: 'star-wars', label: 'Star Wars', icon: 'planet' },
  { id: 'holiday', label: 'Holiday', icon: 'snowflake' },
  // Only put a tracker in 'mystery' when Chelsea asks for it.
  { id: 'mystery', label: 'Mystery Sets', icon: 'gift' },
] as const;
export type Category = (typeof categories)[number]['id'];

export const trackersIntro = 'Printable pin collection trackers for fellow collectors.';
// Small print under the trackers. Matches the note on her PDFs.
export const productsNote =
  'Unofficial fan-made pin collection trackers, free for personal use. Not affiliated with or endorsed by Disney or Lucasfilm.';
// Extra line wherever the Mystery Sets sheets show, since those aren't her own work.
export const mysteryNote =
  "One exception: the Hidden Disney mystery set sheets are Disney's own pin preview sheets, © Disney, shared here for reference.";

export type Product = {
  name: string; // bold line on the card
  subtitle: string; // smaller line under it
  categories: Category[]; // which filters show it; [] = only under "All Trackers"
  file: string; // PDF in public/downloads/
  image: string; // cover in src/assets/products/ (the top of it shows on the card)
  badge?: 'new' | 'featured';
};

// To add a tracker:
//   1. Put the PDF in      public/downloads/<slug>-pin-tracker.pdf
//   2. Put its cover in    src/assets/products/<slug>-pin-tracker.jpg  (a picture of page 1)
//   3. Add a line below:   pdf('slug', 'Name', 'Second line', ['parks', 'holiday']),
//      For a badge, end it with:  ['parks']),
const pdf = (slug: string, name: string, subtitle: string, categories: Category[], badge?: Product['badge']): Product => ({
  name,
  subtitle,
  categories,
  badge,
  file: `${slug}-pin-tracker.pdf`,
  image: `${slug}-pin-tracker.jpg`,
});

// Order here = order on the page.
export const products: Product[] = [
  pdf('disney-2027', 'Disney 2027', 'Mystery Pin Collection', []),
  pdf('brush-of-magic-series-4', 'Brush of Magic', 'Series 4 • 2026', [], 'new'),
  pdf('brush-of-magic-series-3', 'Brush of Magic', 'Series 3 • 2026', [], 'new'),
  pdf('brush-of-magic-series-2', 'Brush of Magic', 'Series 2 • 2026', [], 'new'),
  pdf('brush-of-magic-series-1', 'Brush of Magic', 'Series 1 • 2026', [], 'new'),
  pdf('halloween-pets-2026', 'Halloween Pets 2026', 'Mystery Pin Collection', ['holiday'], 'new'),
  pdf('trick-or-chipmunk-2026', 'Trick or Chipmunk', 'Halloween Mystery Pins', ['holiday'], 'new'),
  pdf('mini-mix-its-series-2', 'Mini Mix-Its', 'Series 2 Mystery Pins', [], 'new'),
  pdf('mini-mix-its-series-1', 'Mini Mix-Its', 'Series 1 Mystery Pins', [], 'new'),
  pdf('stitch-attacks-snacks-2025', 'Stitch Attacks Snacks', '2025 Mystery Pin Collection', [], 'new'),
  pdf('epcot-world-showcase-2026', 'World Showcase 2026', 'EPCOT Mystery Pins', ['parks']),
  pdf('figment-world-showcase-2026', 'Figment World Showcase', 'EPCOT 2026 Mystery Set', ['parks']),
  pdf('epcot-2025', 'EPCOT 2025', 'Mystery Pin Collection', ['parks']),
  pdf('valentines-2026', "Valentine's Day 2026", 'Mystery Pin Collection', ['holiday']),
  pdf('ice-cream-bar-series-2', 'Ice Cream Bar', 'Series 2 Mystery Pins', []),
  pdf('ice-cream-bar-series-1', 'Ice Cream Bar', 'Series 1 Mystery Pins', []),
  pdf('pixie-plush-2024', 'Pixie Plush', '2024 Mystery Pin Collection', []),
  pdf('wondrous-winter-2026', 'Wondrous Winter 2026', 'Mystery Pin Collection', ['holiday']),
  pdf('winter-dreams-2026', 'Winter Dreams 2026', 'Mystery Pin Collection', ['holiday']),
  pdf('plutos-christmas-tree-2025', "Pluto's Christmas Tree", '2025 Pin Collection', ['holiday']),
  pdf('wishables-shimmer-2026', 'Wishables Shimmer', '2026 Pin Collection', []),
  pdf('attraction-alphabet', 'Attraction Alphabet', 'A–Z Disney Parks Pins', ['parks']),
  pdf('animated-cuties', 'Animated Cuties', 'Series 1 & 2 Pin Collection', []),
  pdf('very-merry-christmas-party-2025', 'Very Merry Christmas Party', '2025 Pin Collection', ['parks', 'holiday']),
  pdf('merry-stitchmas-2025', 'Merry Stitchmas', '2025 Holiday Pin Collection', ['holiday']),
  pdf('vending-machine-2026', 'Vending Machine 2026', 'Gacha Pin Collection', ['parks']),
  pdf('ducks-of-disney-series-2', 'Ducks of Disney', 'Series 2 Mystery Pins', []),
  pdf('ducks-of-disney-series-1', 'Ducks of Disney', 'Series 1 Mystery Pins', []),
  pdf('disney-blooms-2026', 'Disney Blooms', '2026 Mystery Pin Collection', []),
  pdf('character-trash-bins', 'Character Trash Bins', '2025 Mystery Pouch Pins', ['parks']),
  pdf('towel-animal-treasures-2026', 'Towel Animal Treasures', 'Cruise Line Mystery Pins', ['cruise']),
  pdf('very-merry-christmas-party-2026', 'Very Merry Christmas Party', '2026 Pin Collection', ['parks', 'holiday']),
  pdf('cruise-food-favorites', 'Cruise Food Favorites', 'Cruise Line Mystery Pins', ['cruise']),
  pdf('resort-christmas', 'Resort Christmas', 'Pin Collection', ['parks', 'holiday']),
  pdf('winter-gnomes', 'Winter Gnomes', 'Pin Collection', ['holiday']),
  pdf('wdw-55th-anniversary', 'WDW 55th Anniversary', 'Pin Collection', ['parks']),
  pdf('star-wars-droid', 'Star Wars Droid', 'Mystery Pin Collection', ['star-wars']),
  pdf('star-wars-light-vs-dark', 'Light Side vs Dark Side', 'Star Wars Mystery Pins', ['star-wars']),
  pdf('galaxys-edge-resistance', "Galaxy's Edge", 'Join the Resistance', ['parks', 'star-wars']),
  pdf('cosmic-rewind', 'Cosmic Rewind', 'Guardians Mystery Pins', ['parks']),
  pdf('hidden-disney-2026-wave-b', 'Hidden Disney 2026', 'Wave B (Summer)', ['mystery']),
  pdf('hidden-disney-2026-wave-a', 'Hidden Disney 2026', 'Wave A (Spring)', ['mystery']),
  pdf('hidden-disney-2025-wave-b', 'Hidden Disney 2025', 'Wave B (Summer)', ['mystery']),
  pdf('hidden-disney-2025-wave-a', 'Hidden Disney 2025', 'Wave A (Spring)', ['mystery']),
  pdf('zootopia-better-zoogether', 'Better Zoogether', 'Zootopia Pin Collection', ['parks']),
  pdf('toy-story-5', 'Toy Story 5', 'Mystery Pin Collection', []),
  pdf('als-toy-barn-easter', "Al's Toy Barn", 'Shanghai Easter Pins', ['parks', 'holiday']),
  pdf('cruise-life-2026', 'Cruise Life 2026', 'Mystery Pin Collection', ['cruise']),
  pdf('cruise-porthole', 'Cruise Portholes', 'Pin Collection', ['cruise']),
  pdf('cruise-towels', 'Cruise Towels', 'Pin Collection', ['cruise']),
  pdf('skyliner', 'Skyliner', 'Pin Collection', ['parks']),
  pdf('zootopia-police', 'Zootopia Police', 'Pin Collection', []),
  pdf('may-the-4th-2026', 'May the 4th 2026', 'Star Wars Day Pins', ['star-wars']),
];

// ── Contact page ────────────────────────────────────────────
// Set email to '' or mailingAddress to [] to hide either one.
export const contact = {
  email: 'chelsea.d.chatham@gmail.com',
  // Each part goes on its own line.
  mailingAddress: ['P.O. Box 243', 'Plymouth, FL 32768'],
};
