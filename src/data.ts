/**
 * ─────────────────────────────────────────────────────────────
 *  THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE THE SITE.
 * ─────────────────────────────────────────────────────────────
 *  • Add a social:  copy a line in `socials` and change it.
 *  • Add a product: copy a block in `products`, change it, and drop
 *    its image into src/assets/products/ (just the filename goes here).
 *  • Anything marked TODO is a placeholder waiting for real info.
 *
 *  Order in these lists = order on the page.
 */

import type { Platform } from './lib/icons';

// ── Site / SEO ──────────────────────────────────────────────
export const site = {
  url: 'https://chelseadawn.social',
  title: 'Chelsea Dawn',
  description: "All of Chelsea Dawn's socials and digital products in one place.", // TODO: final wording
};

// ── Profile header ──────────────────────────────────────────
export const profile = {
  name: 'Chelsea Dawn',
  // TODO: her real bio. Keep it to one or two short lines.
  tagline: 'Sunsets, sea turtles & a little everyday magic ✨',
  // Put her photo in src/assets/profile/ and set the filename here.
  // Leave as '' to show her initials instead.
  photo: 'chelsea.jpg', // file in src/assets/profile/ (square, 400×400 or larger)
  photoAlt: 'Chelsea Dawn with long dark hair and a cream knit scarf',
  initials: 'CD',
};

// ── Socials ─────────────────────────────────────────────────
// `platform` picks the icon: instagram | tiktok | youtube | pinterest |
//   facebook | threads | x | website | email
// Each one becomes a big button under "Follow along".
export type Social = {
  platform: Platform;
  label: string; // shown on the big button, e.g. "Instagram"
  handle: string; // small text under the label, e.g. "@chelseadawn"
  url: string;
};

export const socials: Social[] = [
  { platform: 'tiktok', label: 'TikTok', handle: '@chelsea_dawn_89', url: 'https://www.tiktok.com/@chelsea_dawn_89' },
  { platform: 'facebook', label: 'Facebook', handle: 'Chelsea Dawn', url: 'https://www.facebook.com/profile.php?id=61593478574372' },

  // Not on the page yet. Fill in and remove the `//` to turn one on.
  // { platform: 'instagram', label: 'Instagram', handle: '@TODO', url: 'https://instagram.com/TODO' },
  // { platform: 'youtube', label: 'YouTube', handle: 'Latest videos', url: 'https://youtube.com/@TODO' },
  // { platform: 'pinterest', label: 'Pinterest', handle: '@TODO', url: 'https://pinterest.com/TODO' },
];

// ── Free downloads (digital products) ───────────────────────
// The whole section is HIDDEN while this list is empty.
//
// To add a free PDF:
//   1. Put the PDF in   public/downloads/   (e.g. public/downloads/beach-planner.pdf)
//   2. Put a square cover image in   src/assets/products/   (optional)
//   3. Add an entry below, e.g.
//      { name: 'Beach Day Planner', price: 'Free', url: '/downloads/beach-planner.pdf',
//        store: 'download', image: 'beach-planner.jpg', badge: 'new' },
//
// `store: 'download'` makes the tile download the file and show "PDF".
// For something sold elsewhere, use the full store URL and 'etsy', 'stan', etc.
export const productsHeading = 'Free pin trackers';
// Small print under the grid ('' to hide). Matches the note on her PDFs.
export const productsNote =
  'Unofficial fan-made pin collection trackers, free for personal use. Not affiliated with or endorsed by Disney or Lucasfilm.';

export type Product = {
  name: string;
  price: string; // free text: "Free", "$12", "$9–$15"
  url: string; // '/downloads/file.pdf' for her own PDFs, or a full store URL
  store: 'download' | 'etsy' | 'stan' | 'gumroad' | 'shopify' | 'other';
  image?: string; // filename in src/assets/products/; leave out for a seashell placeholder
  imageAlt?: string; // describe the image; defaults to the product name
  badge?: 'new' | 'featured';
};

// Shortcut so each entry below stays on a few lines.
const pdf = (slug: string, name: string, extra: Partial<Product> = {}): Product => ({
  name,
  price: 'Free',
  url: `/downloads/${slug}.pdf`,
  store: 'download',
  image: `${slug}.jpg`,
  imageAlt: `Preview of the ${name}`,
  ...extra,
});

// Each line = one tile. File: public/downloads/<slug>.pdf, cover: src/assets/products/<slug>.jpg
// Add a badge like this: pdf('slug', 'Name', { badge: 'new' })
export const products: Product[] = [
  pdf('disney-2027-pin-tracker', 'Disney 2027 Mystery Pin Tracker', { badge: 'new' }),
  pdf('resort-christmas-pin-tracker', 'Resort Christmas Pin Tracker'),
  pdf('winter-gnomes-pin-tracker', 'Winter Gnomes Pin Tracker'),
  pdf('wdw-55th-anniversary-pin-tracker', 'Walt Disney World 55th Anniversary Pin Tracker', { badge: 'new' }),
  pdf('star-wars-droid-pin-tracker', 'Star Wars Droid Mystery Pin Tracker', { badge: 'new' }),
  pdf('star-wars-light-vs-dark-pin-tracker', 'Star Wars Light vs Dark Side Pin Tracker', { badge: 'new' }),
  pdf('galaxys-edge-resistance-pin-tracker', "Galaxy's Edge Join the Resistance Pin Tracker", { badge: 'new' }),
  pdf('cosmic-rewind-pin-tracker', 'Guardians of the Galaxy Cosmic Rewind Pin Tracker', { badge: 'new' }),
  pdf('zootopia-better-zoogether-pin-tracker', 'Zootopia Better Zoogether Pin Tracker'),
  pdf('toy-story-5-pin-tracker', 'Toy Story 5 Mystery Pin Tracker'),
  pdf('als-toy-barn-easter-pin-tracker', "Al's Toy Barn Easter Pin Tracker"),
  pdf('cruise-life-2026-pin-tracker', 'Cruise Life 2026 Mystery Pin Tracker'),
  pdf('cruise-porthole-pin-tracker', 'Cruise Porthole Pin Tracker'),
  pdf('cruise-towels-pin-tracker', 'Cruise Towels Pin Tracker'),
  pdf('skyliner-pin-tracker', 'Skyliner Pin Tracker'),
  pdf('zootopia-police-pin-tracker', 'Zootopia Police Station Pin Tracker'),
  pdf('may-the-4th-2026-pin-tracker', 'May the 4th 2026 Pin Tracker'),
];

// ── Contact (shown right under her name at the top) ─────────
// Set email to '' or mailingAddress to [] to hide either one.
export const contact = {
  email: 'chelsea.d.chatham@gmail.com',
  // Shown on one line, joined with commas.
  mailingAddress: ['P.O. Box 243', 'Plymouth, FL 32768'],
};

// Optional "See all products" link under the grid ('' to hide).
export const shopAllUrl = ''; // TODO: her storefront URL
