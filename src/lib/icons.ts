/**
 * Icon lookup for socials. Brand shapes come from the `simple-icons`
 * package (single 24×24 SVG paths); "website" and "email" are hand-drawn.
 * To support a new platform: add it to `icons` below, then use it in data.ts.
 */
import { siInstagram, siTiktok, siYoutube, siPinterest, siFacebook, siThreads, siX } from 'simple-icons';

const icons = {
  instagram: siInstagram.path,
  tiktok: siTiktok.path,
  youtube: siYoutube.path,
  pinterest: siPinterest.path,
  facebook: siFacebook.path,
  threads: siThreads.path,
  x: siX.path,
  // Globe
  website:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8ZM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3Zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4.4-3.6C8.9 5.5 8.4 6.7 8.1 8ZM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4Zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4Zm.2 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 0 1-4.4 3.6Zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.4a8 8 0 0 1 0 4h-3.4Z',
  // Envelope
  email:
    'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.3-8-5.3ZM5.6 7 12 11.2 18.4 7H5.6Z',
} as const;

export type Platform = keyof typeof icons;

export const iconPath = (p: Platform) => icons[p];

/** Friendly store names for the "on Etsy" label on product cards. */
export const storeNames = {
  download: '', // her own PDFs: no store label
  etsy: 'Etsy',
  stan: 'Stan',
  gumroad: 'Gumroad',
  shopify: 'Shop',
  other: '',
} as const;
