/**
 * Lets data.ts refer to images by filename (e.g. 'planner.jpg') instead of
 * needing an import per image. Astro finds every image in src/assets/ at
 * build time, then resizes and converts them to WebP automatically.
 */
import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** folder: 'products' | 'profile'. Returns undefined if the file isn't found. */
export function findImage(folder: string, file?: string): ImageMetadata | undefined {
  if (!file) return undefined;
  const hit = all[`../assets/${folder}/${file}`];
  if (!hit) {
    // Shows up in the terminal during dev/build so typos are easy to spot.
    console.warn(`[images] Not found: src/assets/${folder}/${file}`);
  }
  return hit?.default;
}
