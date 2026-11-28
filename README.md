# chelseadawn.social

Chelsea Dawn's link-in-bio page. Built with [Astro](https://astro.build): the
output is plain HTML + CSS with **no JavaScript** shipped to visitors.

## Updating the site
Edit **`src/data.ts`**. That's it. It holds the profile, socials and products.

- **Add a product:** copy a block in `products`, edit it, and drop its image in
  `src/assets/products/` (put only the filename in `image`). Square images
  look best; they are resized and converted to WebP automatically.
- **Add a social:** copy a line in `socials`. `featured: true` also gives it a
  big button under "Follow along".
- **Profile photo:** put it in `src/assets/profile/` and set `profile.photo`.
- Search for `TODO` to find every placeholder still waiting for real info.

## Run locally
```sh
npm install      # first time only
npm run dev      # http://localhost:4321, auto-reloads as you edit
npm run build    # outputs the finished site to dist/
npm run preview  # serves dist/ to double-check a build
npm run images   # regenerate the link-preview image + icons (needs Google Chrome)
```

## Link previews & icons
- `public/og-image.png`: the 1200×630 card shown when the link is shared.
  Its design lives in `scripts/og/og.html`. Edit that, then `npm run images`.
  Re-run it whenever her profile photo changes.
- `public/favicon.svg`: the turtle tab icon. The PNG icons are generated from it.
- After deploying, check how previews look at https://www.opengraph.xyz.
  Facebook/Instagram cache previews, so use
  https://developers.facebook.com/tools/debug/ → "Scrape Again" after changes.

## Where things live
| Path | What |
|---|---|
| `src/data.ts` | All content (the file you edit) |
| `src/styles/global.css` | Colors, fonts, theme variables |
| `src/components/` | Profile header, link buttons, product cards, beach footer |
| `src/lib/icons.ts` | Social icons + store names |
| `reference/original-draft.html` | The first hand-written draft, kept for reference |

Deploy + DNS instructions: coming in step 5.
