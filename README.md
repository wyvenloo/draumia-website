# DRAUMIA

DRAUMIA is an English and Traditional Chinese website for cross-border furnishing and bespoke interior projects. Visitors can browse furniture collections, compare materials, explore design services, and prepare a project enquiry on desktop or mobile.

## Project walkthrough

- **Furniture and materials.** Browse collections by style and explore finishes in wood, stone, metal, glass, leather, and textiles.
- **Bespoke services.** Explore interior design, custom cabinetry, door and wall systems, and project coordination.
- **Project enquiries.** Enter a project location, select a service, describe the brief, and optionally attach a PDF, JPG, or PNG file. The portfolio form validates the fields and attachment locally and displays a confirmation. It does not send email or upload files.

## How I built DRAUMIA

I used Codex throughout the entire website development process, from building the bilingual pages to refining mobile navigation and implementing the enquiry form. For the original enquiry workflow, I used separate fields for location, service, and project details so the team could review a structured brief and reply directly to the customer by email.

I generated every image on the website with GPT Image 2 using text-to-image generation. I wrote precise prompts describing the furniture style, materials, and spatial arrangement for each scene.

## Run locally

Install Node.js 20.9 or later, then run these commands from the repository root:

```bash
npm ci
npm run dev
```

Open [the local site](http://localhost:4000). To generate the static website, run `npm run build`. The exported pages and assets are written to `out/`.

## Optional live email delivery

The default portfolio works without credentials. To accept real enquiries, host the exported site and its Worker together on the same origin. The form posts to `/api/contact`.

1. Configure a verified sender domain in Resend and a Turnstile widget for your site's hostname. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_CONTACT_DELIVERY=live`, and enter the public widget key in `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. These values are embedded at build time.
2. In the top-level `vars` in `wrangler.jsonc`, set `CONTACT_FROM` to your verified sender address, add `CONTACT_RECIPIENT` with your destination inbox, and set `TURNSTILE_ALLOWED_HOSTNAMES` to your hostname. Set `SITE_BLOCKED` and `CONTACT_SIMULATION_MODE` to the string `"false"`. For the named dev deployment, configure its separate vars instead.
3. For the default Worker deployment, configure secrets with `npx wrangler secret put RESEND_API_KEY` and `npx wrangler secret put TURNSTILE_SECRET_KEY`. For local Wrangler development, place secrets in an ignored `.dev.vars` file. Keep secrets out of public frontend variables.
4. Deploy with `npm run deploy:production`. Submit a test enquiry and check your destination inbox. The Worker uses the customer's email as Reply-To. The separate `preview:cloudflare` command uses simulation and does not send email.

## GitHub Pages

The Pages workflow builds the portfolio for `https://wyvenloo.github.io/draumia-website/`. Select **GitHub Actions** under **Settings → Pages → Build and deployment**. A push to `main` then publishes the static export. Local development uses the root path by default.
