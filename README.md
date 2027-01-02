# chelseadawn.social

Chelsea Dawn's link-in-bio page. Built with [Astro](https://astro.build): the
output is plain HTML + CSS with **no JavaScript** shipped to visitors.

## Pages
| Address | What |
|---|---|
| `/` | Logo, tagline and the big menu buttons |
| `/pin-trackers/` | All trackers, with filter buttons |
| `/pin-trackers/star-wars/` (also `characters`, `films`, `parks`, `resorts`, `cruise`, `holiday`, `hidden-disney`, `international`, `events`, `new`) | One type only, handy for sharing. `new` fills itself from the New badges |
| `/suggest/` | Suggest a Tracker form: opens the visitor's email app addressed to Chelsea |
| `/about/`, `/contact/` | Short text pages |

## Updating the site
Edit **`src/data.ts`**. It holds all the words, links and trackers.

- **Add a pin tracker:** put the PDF in `public/downloads/`, a picture of its
  first page in `src/assets/products/`, then add one line to `products`. The
  steps are written right above the list. Keep each PDF under 25 MB.
- **Change which filters show a tracker:** edit the list in square brackets on
  its line, e.g. `['characters', 'mystery']`.
- **Add a filter:** add a line to `categories`. Icons are in `src/components/Art.astro`.
- **About Me text:** edit `profile.about` (greeting, intro, sections, closing). The banner under her photo is `src/assets/art/about-banner.webp`.
- **Add a social:** copy a line in `socials`.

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
- `public/favicon.svg`: the turtle tab icon. The PNG icons are generated from it.
- After deploying, check how previews look at https://www.opengraph.xyz.
  Facebook/Instagram cache previews, so use
  https://developers.facebook.com/tools/debug/ → "Scrape Again" after changes.

## Where things live
| Path | What |
|---|---|
| `src/data.ts` | All content (the file you edit) |
| `src/styles/global.css` | Colors, fonts, theme variables |
| `src/layouts/Page.astro` | Shared frame: flowers, logo, menu, footer |
| `src/pages/` | One file per page |
| `src/components/` | Menu buttons, tracker cards, drawn icons |
| `src/assets/art/` | Logo, sky, flowers and sunset, from Chelsea's mockups |
| `src/lib/icons.ts` | Social icons |
| `reference/original-draft.html` | The first hand-written draft, kept for reference |

## Deploying (free: Cloudflare Pages)
The code lives at https://github.com/ChatCustoms/ChelseaDawn.social.
Once set up, **every push to `main` redeploys the site automatically** (~1 min).

### One-time setup
**1. Create the Pages project**
1. Sign up (free, no card) at https://dash.cloudflare.com.
2. **Workers & Pages → Create → Pages → Connect to Git.** If you only see
   Workers options, look for the "Looking to deploy Pages?" link.
3. Authorize GitHub, then pick **ChatCustoms/ChelseaDawn.social**.
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - (Node version comes from the `.node-version` file, no setting needed.)
5. **Save and Deploy.** You'll get a test URL like `chelseadawn-social.pages.dev`.

**2. Move DNS to Cloudflare** (the domain stays registered and renewed at Porkbun)
1. In Cloudflare: **Add a domain** → `chelseadawn.social` → choose the **Free** plan.
   It imports existing DNS records. Cloudflare then shows **two nameservers**
   (like `xxx.ns.cloudflare.com`).
2. In Porkbun: **Domain Management → chelseadawn.social → Details →
   Authoritative Nameservers → Edit**. Delete the Porkbun ones, paste the two
   Cloudflare ones, save. If DNSSEC is on at Porkbun, turn it off first.
3. Wait until Cloudflare shows the domain as **Active** (usually minutes,
   occasionally up to 24 h). Cloudflare emails you when it's done.

> Using Porkbun email forwarding (e.g. hello@chelseadawn.social)? Before
> switching, check that Cloudflare imported the MX/TXT records, or set up
> Cloudflare Email Routing (also free) instead.

**3. Attach the domain to the site**
The project was created as a **Worker** (`wrangler.jsonc` tells it to serve `dist/`).
1. First, in **Domains → chelseadawn.social → DNS → Records**, delete any
   A / AAAA / CNAME records named `chelseadawn.social` or `www` that Cloudflare
   copied from Porkbun. (Porkbun's own DNS page no longer matters once the
   nameservers point to Cloudflare.) Keep MX/TXT records (email).
2. **Workers & Pages → chelseadawn-social → Domains → Add Domain** →
   leave subdomain empty (root) → Add domain. Repeat with subdomain `www`.
3. HTTPS certificates are issued automatically within a few minutes.

**4. Turn on free analytics**
**Domains → chelseadawn.social → Web Analytics → Enable** (or *Analytics & Logs → Web Analytics* in the sidebar).
It's cookieless, so no cookie banner is needed.

### Updating after setup
Edit `src/data.ts` (or anything else), then:
```sh
git add -A
git commit -m "Add new product"
git push
```
You can also edit `src/data.ts` right on github.com (pencil icon → Commit). It redeploys either way.
