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
// `featured: true` → also gets a big "Follow along" button.
//   Everything appears in the small icon row under her name.
export type Social = {
  platform: Platform;
  label: string; // shown on the big button, e.g. "Instagram"
  handle: string; // small text under the label, e.g. "@chelseadawn"
  url: string;
  featured?: boolean;
};

export const socials: Social[] = [
  { platform: 'tiktok', label: 'TikTok', handle: '@chelsea_dawn_89', url: 'https://www.tiktok.com/@chelsea_dawn_89', featured: true },
  { platform: 'facebook', label: 'Facebook', handle: 'Chelsea Dawn', url: 'https://www.facebook.com/profile.php?id=61593478574372', featured: true },

  // Not on the page yet. Fill in and remove the `//` to turn one on.
  // { platform: 'instagram', label: 'Instagram', handle: '@TODO', url: 'https://instagram.com/TODO', featured: true },
  // { platform: 'youtube', label: 'YouTube', handle: 'Latest videos', url: 'https://youtube.com/@TODO', featured: true },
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
export const productsHeading = 'Free downloads';

export type Product = {
  name: string;
  price: string; // free text: "Free", "$12", "$9–$15"
  url: string; // '/downloads/file.pdf' for her own PDFs, or a full store URL
  store: 'download' | 'etsy' | 'stan' | 'gumroad' | 'shopify' | 'other';
  image?: string; // filename in src/assets/products/; leave out for a seashell placeholder
  imageAlt?: string; // describe the image; defaults to the product name
  badge?: 'new' | 'featured';
};

export const products: Product[] = [
  // TODO: add her PDFs here (see the example above)
];

// ── Contact ("Say hello" section) ──────────────────────────
// Set email to '' or mailingAddress to [] to hide either one.
export const contact = {
  email: 'chelsea.d.chatham@gmail.com',
  // One line per array item, exactly as it should appear.
  mailingAddress: ['Chelsea Dawn', 'P.O. Box 243', 'Plymouth, FL 32768'],
};

// Optional "See all products" link under the grid ('' to hide).
export const shopAllUrl = ''; // TODO: her storefront URL
