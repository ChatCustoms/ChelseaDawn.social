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
  // Banner under her photo on the About Me page (file in src/assets/art/).
  banner: 'about-banner.webp',
  bannerAlt: 'Disney Fan, Pin Collector, Traveler, Sea Turtle Lover, Sunset Chaser, Family First',
  // About Me page. `greeting` is the big first line; each line in quotes is one
  // paragraph; each section gets its own heading.
  about: {
    greeting: "Hey, I'm Chelsea! 🌴",
    intro: [
      'Florida living, Disney adventures, a little sunshine, and an unreasonable amount of Disney pins!',
      "I'm a wife, mom, Marine Corps veteran, Walt Disney World Annual Passholder, and Disney pin collector. I love sea turtles, beach sunsets, Disney cruises, and finding a little magic in everyday life.",
      "What started as a fun Disney hobby quickly turned into collecting, trading, organizing, and creating my own printable pin trackers. Apparently, collecting pins wasn't enough — I needed an entire organizational system to go with them!",
    ],
    sections: [
      {
        emoji: '📌',
        title: 'My Pin Trading Personality',
        text: [
          "I'm definitely a completionist. That one missing pin in a collection will live rent-free in my head until I find it. I love the excitement of mystery pins, completing collections, discovering new releases, and connecting with fellow collectors.",
          "And yes, I've absolutely started another collection before finishing the previous one. We don't talk about that.",
        ],
      },
      {
        emoji: '🎨',
        title: 'Why I Create Free Pin Trackers',
        text: [
          'I wanted a fun, creative, and organized way to keep track of my Disney pin collections, so I started designing my own trackers.',
          'Rather than keeping them to myself, I decided to share them with the Disney pin trading community — completely free for personal use!',
          "Whether you're just beginning your collection or already running out of pin board space, I hope my trackers make your collecting journey a little more magical.",
        ],
      },
      {
        emoji: '🏰',
        title: 'Beyond the Pins',
        text: [
          "When I'm not hunting down missing pins or designing trackers, you'll find me enjoying Disney adventures with my family, planning our next Disney cruise, exploring Florida, or sharing my adventures on TikTok.",
          'My faith, family, creativity, and love for community are at the heart of who I am.',
        ],
      },
    ],
    closing:
      "Thanks for being part of my little corner of the Disney universe. Happy collecting, and may your next mystery box contain the pin you've been searching for!",
  },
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
  { id: 'characters', label: 'Disney Characters', icon: 'smile' },
  { id: 'films', label: 'Pixar & Disney Films', icon: 'clapper' },
  { id: 'parks', label: 'Disney Parks & Attractions', icon: 'castle' },
  { id: 'resorts', label: 'Disney Resorts & Hotels', icon: 'hotel' },
  { id: 'cruise', label: 'Disney Cruise Line', icon: 'ship' },
  { id: 'holiday', label: 'Holidays & Seasonal', icon: 'snowflake' },
  { id: 'hidden-disney', label: 'Hidden Disney', icon: 'eye' },
  { id: 'star-wars', label: 'Star Wars', icon: 'planet' },
  { id: 'international', label: 'International Disney', icon: 'globe' }, // Shanghai, Hong Kong, Tokyo, Paris
  { id: 'events', label: 'Special Events & Anniversaries', icon: 'party' },
  // Filled in by itself: every tracker with the 'new' badge.
  { id: 'new', label: 'Newly Added', icon: 'sparkles' },
] as const;
export type Category = (typeof categories)[number]['id'];
type Tag = Exclude<Category, 'new'>;

export const trackersIntro = 'Printable pin collection trackers for fellow collectors.';
// Small print under the trackers. Matches the note on her PDFs.
export const productsNote =
  'Unofficial fan-made pin collection trackers, free for personal use. Not affiliated with or endorsed by Disney, Marvel or Lucasfilm.';
// Extra line wherever the Hidden Disney sheets show, since those aren't her own work.
export const mysteryNote =
  "One exception: the Hidden Disney mystery set sheets are Disney's own pin preview sheets, © Disney, shared here for reference.";

export type Product = {
  name: string; // bold line on the card
  subtitle: string; // smaller line under it
  categories: Tag[]; // which filters show it; [] = only under "All Trackers"
  file: string; // PDF in public/downloads/
  image: string; // cover in src/assets/products/ (the top of it shows on the card)
  badge?: 'new' | 'featured';
};

// To add a tracker:
//   1. Put the PDF in      public/downloads/<slug>-pin-tracker.pdf
//   2. Put its cover in    src/assets/products/<slug>-pin-tracker.jpg  (a picture of page 1)
//   3. Add a line below:   pdf('slug', 'Name', 'Second line', ['characters']),
//      For a badge, end it with:  ['parks']),
const pdf = (slug: string, name: string, subtitle: string, categories: Tag[], badge?: Product['badge']): Product => ({
  name,
  subtitle,
  categories,
  badge,
  file: `${slug}-pin-tracker.pdf`,
  image: `${slug}-pin-tracker.jpg`,
});

// Order here = order on the page.
export const products: Product[] = [
  pdf('disney-2027', 'Disney 2027', 'Mystery Pin Collection', ['characters']),
  pdf('nightmare-stockings-2026', 'Nightmare Before Christmas', 'Haunted Mansion 25th Anniversary', ['films', 'parks', 'holiday', 'events'], 'new'),
  pdf('nightmare-wreath-2026', 'Nightmare Before Christmas', '2026 Mystery Pin Collection', ['films', 'holiday'], 'new'),
  pdf('disney-2026', 'Disney 2026', 'Mystery Pin Set', ['characters'], 'new'),
  pdf('magical-day-2026', 'Most Magical Day Ever', 'WDW 2026 Mystery Pins', ['characters', 'parks'], 'new'),
  pdf('shanghai-spring-easter-2026', 'Spring Easter Eggs', 'Shanghai Disney Resort 2026', ['international', 'parks', 'holiday', 'characters'], 'new'),
  pdf('shanghai-avengers-hexagon-2026', 'Marvel Avengers Hexagon', 'Shanghai Mystery Pins 2026', ['international', 'parks'], 'new'),
  pdf('star-wars-resist-2025', 'Star Wars Resist!', '2025 Mystery Pin Collection', ['star-wars'], 'new'),
  pdf('star-wars-2024', 'Star Wars 2024', 'Mystery Pin Set', ['star-wars'], 'new'),
  pdf('brush-of-magic-series-4', 'Brush of Magic', 'Series 4 • 2026', ['characters']),
  pdf('brush-of-magic-series-3', 'Brush of Magic', 'Series 3 • 2026', ['characters']),
  pdf('brush-of-magic-series-2', 'Brush of Magic', 'Series 2 • 2026', ['characters']),
  pdf('brush-of-magic-series-1', 'Brush of Magic', 'Series 1 • 2026', ['characters']),
  pdf('halloween-pets-2026', 'Halloween Pets 2026', 'Mystery Pin Collection', ['holiday']),
  pdf('trick-or-chipmunk-2026', 'Trick or Chipmunk', 'Halloween Mystery Pins', ['characters', 'holiday']),
  pdf('mini-mix-its-series-2', 'Mini Mix-Its', 'Series 2 Mystery Pins', ['characters']),
  pdf('mini-mix-its-series-1', 'Mini Mix-Its', 'Series 1 Mystery Pins', ['characters']),
  pdf('stitch-attacks-snacks-2025', 'Stitch Attacks Snacks', '2025 Mystery Pin Collection', ['characters']),
  pdf('epcot-world-showcase-2026', 'World Showcase 2026', 'EPCOT Mystery Pins', ['parks']),
  pdf('figment-world-showcase-2026', 'Figment World Showcase', 'EPCOT 2026 Mystery Set', ['parks']),
  pdf('epcot-2025', 'EPCOT 2025', 'Mystery Pin Collection', ['parks']),
  pdf('valentines-2026', "Valentine's Day 2026", 'Mystery Pin Collection', ['characters', 'holiday']),
  pdf('ice-cream-bar-series-2', 'Ice Cream Bar', 'Series 2 Mystery Pins', ['characters']),
  pdf('ice-cream-bar-series-1', 'Ice Cream Bar', 'Series 1 Mystery Pins', ['characters']),
  pdf('pixie-plush-2024', 'Pixie Plush', '2024 Mystery Pin Collection', ['characters']),
  pdf('wondrous-winter-2026', 'Wondrous Winter 2026', 'Mystery Pin Collection', ['holiday']),
  pdf('winter-dreams-2026', 'Winter Dreams 2026', 'Mystery Pin Collection', ['holiday']),
  pdf('plutos-christmas-tree-2025', "Pluto's Christmas Tree", '2025 Pin Collection', ['characters', 'holiday']),
  pdf('wishables-shimmer-2026', 'Wishables Shimmer', '2026 Pin Collection', ['characters']),
  pdf('attraction-alphabet', 'Attraction Alphabet', 'A–Z Disney Parks Pins', ['parks']),
  pdf('animated-cuties', 'Animated Cuties', 'Series 1 & 2 Pin Collection', ['characters']),
  pdf('very-merry-christmas-party-2025', 'Very Merry Christmas Party', '2025 Pin Collection', ['parks', 'holiday', 'events']),
  pdf('merry-stitchmas-2025', 'Merry Stitchmas', '2025 Holiday Pin Collection', ['characters', 'holiday']),
  pdf('vending-machine-2026', 'Vending Machine 2026', 'Gacha Pin Collection', ['parks']),
  pdf('ducks-of-disney-series-2', 'Ducks of Disney', 'Series 2 Mystery Pins', ['characters']),
  pdf('ducks-of-disney-series-1', 'Ducks of Disney', 'Series 1 Mystery Pins', ['characters']),
  pdf('disney-blooms-2026', 'Disney Blooms', '2026 Mystery Pin Collection', ['characters']),
  pdf('character-trash-bins', 'Character Trash Bins', '2025 Mystery Pouch Pins', ['parks']),
  pdf('towel-animal-treasures-2026', 'Towel Animal Treasures', 'Cruise Line Mystery Pins', ['cruise']),
  pdf('very-merry-christmas-party-2026', 'Very Merry Christmas Party', '2026 Pin Collection', ['parks', 'holiday', 'events']),
  pdf('cruise-food-favorites', 'Cruise Food Favorites', 'Cruise Line Mystery Pins', ['cruise']),
  pdf('resort-christmas', 'Resort Christmas', 'Pin Collection', ['resorts', 'holiday']),
  pdf('winter-gnomes', 'Winter Gnomes', 'Pin Collection', ['holiday']),
  pdf('wdw-55th-anniversary', 'WDW 55th Anniversary', 'Pin Collection', ['parks', 'events']),
  pdf('star-wars-droid', 'Star Wars Droid', 'Mystery Pin Collection', ['star-wars']),
  pdf('star-wars-light-vs-dark', 'Light Side vs Dark Side', 'Star Wars Mystery Pins', ['star-wars']),
  pdf('galaxys-edge-resistance', "Galaxy's Edge", 'Join the Resistance', ['parks', 'star-wars']),
  pdf('cosmic-rewind', 'Cosmic Rewind', 'Guardians Mystery Pins', ['parks']),
  pdf('hidden-disney-2026-wave-b', 'Hidden Disney 2026', 'Wave B (Summer)', ['hidden-disney']),
  pdf('hidden-disney-2026-wave-a', 'Hidden Disney 2026', 'Wave A (Spring)', ['hidden-disney']),
  pdf('hidden-disney-2025-wave-b', 'Hidden Disney 2025', 'Wave B (Summer)', ['hidden-disney']),
  pdf('hidden-disney-2025-wave-a', 'Hidden Disney 2025', 'Wave A (Spring)', ['hidden-disney']),
  pdf('zootopia-better-zoogether', 'Better Zoogether', 'Zootopia Pin Collection', ['films', 'parks']),
  pdf('toy-story-5', 'Toy Story 5', 'Mystery Pin Collection', ['films']),
  pdf('als-toy-barn-easter', "Al's Toy Barn", 'Shanghai Easter Pins', ['international', 'parks', 'holiday']),
  pdf('cruise-life-2026', 'Cruise Life 2026', 'Mystery Pin Collection', ['cruise']),
  pdf('cruise-porthole', 'Cruise Portholes', 'Pin Collection', ['cruise']),
  pdf('cruise-towels', 'Cruise Towels', 'Pin Collection', ['cruise']),
  pdf('skyliner', 'Skyliner', 'Pin Collection', ['parks']),
  pdf('zootopia-police', 'Zootopia Police', 'Pin Collection', ['films']),
  pdf('may-the-4th-2026', 'May the 4th 2026', 'Star Wars Day Pins', ['star-wars', 'events']),
];

// ── Suggest a Tracker page ──────────────────────────────────
// Suggestions arrive as an email to contact.email (below), from the
// visitor's own email app. Free, nothing to sign up for.
export const suggest = {
  intro: "Looking for a pin set that isn't here yet? Tell me about it and I'll try to make a free tracker for it!",
  subject: 'Pin tracker suggestion',
};

// ── Contact page ────────────────────────────────────────────
// Set email to '' or mailingAddress to [] to hide either one.
export const contact = {
  email: 'chelsea.d.chatham@gmail.com',
  // Each part goes on its own line.
  mailingAddress: ['P.O. Box 243', 'Plymouth, FL 32768'],
};
