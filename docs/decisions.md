# projectnori.com: Decisions log

## 2026-12-18
- Picked projectnori.com as the first site to build in the studio.
- Started the brief interview (docs/brief.md).
- Brief complete (docs/brief.md). Key points: portfolio of demo pages for potential clients; feel = fresh, creative, hooks clients; main action = browse demos; style = clean but creative and interactive; avoid walls of text and corporate feel; Claude creates all content.
- Inspiration research done (docs/inspiration.md, 8 references, no screenshots yet).
- Proposed 3 directions in docs/directions.md: A Playground (recommended), B Kinetic Type, C Nori Sheet; plus 7 demo site types (suggested first 3: restaurant, fitness coach, local service).
- Julian picked direction A, Playground. Design tokens locked in src/styles/tokens.css (palette, Cabinet Grotesk + General Sans, 1.25 type scale, 4px spacing, radii, shadows, motion with reduced-motion zeroing).
- Demo types: art/painting portfolio + shop (Julian's pick), plus café/restaurant and fitness coach (Claude's picks, Julian asked for two random ones). Fictional businesses: Studio Ocotillo, Paloma Café, Rally Strength (src/data/demos.ts).

## 2026-12-18 (build session 1): homepage canvas slice
- Scaffolded Astro 7 + Tailwind 4 by hand. Tokens exposed to Tailwind via @theme inline in global.css.
- Homepage: dot-grid canvas with 3 demo cards (CSS-drawn mini previews in each demo's palette, peek-scroll on hover), decorative desk items, drag-to-pan with inertia, arrow-key panning, Tab to a card pans it into view, Canvas/List toggle (remembered in localStorage).
- Layouts: ≥1200px intro overlays the canvas on the left; 768-1199 intro above a 680px canvas at 0.82 zoom; <768 no dragging, cards stack vertically. Touch devices get "Tap a card" copy.
- Demo links go to temporary on-brand "being built" pages; 404 page added; favicon + robots.txt added.
- Darkened two demo accents for contrast: Ocotillo #A3401F, Paloma #46664A.
- Checked: screenshots at 375/768/1280/1920, no horizontal overflow, no console errors. Lighthouse (mobile and desktop): Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Fonts added: Cabinet Grotesk 700/800 + General Sans 400/500/600, self-hosted woff2 in public/fonts (src/styles/fonts.css), top two preloaded. Re-checked screenshots and Lighthouse after.
- Not done yet: git repo/commits, Open Graph image, sitemap, real contact email (hello@projectnori.com is a placeholder).
- Next step: build the first full demo (Studio Ocotillo).

## 2026-12-19: Studio Ocotillo demo (/demos/ocotillo/)
- Fictional painter "Inés Ocotillo", Alpine TX. Own look inside the demo: Fraunces (variable, self-hosted) + General Sans, cream/terracotta palette.
- All 6 paintings are generated SVG (src/components/ocotillo/Painting.astro, data in src/data/ocotillo.ts): seeded ridges, mesas, ocotillo stalks, stars, grain. No stock or copied art.
- Sections: dark Project Nori demo bar (back link), hero with pointer parallax on painting layers, masonry gallery + lightbox dialog (arrow keys, prev/next), artist quote, print shop (size picker, cart drawer dialog, demo checkout disabled), commission form with inline validation and a success state (nothing is sent).
- Homepage card for Ocotillo now links to the real demo (status 'live'); the other two still use the "being built" page.
- Checked: 375/768/1280 screenshots, no overflow or console errors, interactions scripted (lightbox, cart, form). Lighthouse mobile + desktop: 100/100/100/100.
- Next step: Paloma Café demo.

## 2026-12-20: Launch
- Hosting: Vercel (free Hobby) deploying from private GitHub repo juliandomdiaz/projectnori, branch main. Every push to main deploys to production.
- Domain stays registered at Squarespace. DNS there: A @ 216.198.79.1, CNAME www → fe11131330a2ce5c.vercel-dns-017.com (Squarespace default records removed). Vercel redirects projectnori.com → www.projectnori.com (308), so the site's canonical address is www.
- Pre-launch: Open Graph image (public/og.png), apple-touch-icon, @astrojs/sitemap, robots.txt with sitemap, OG/Twitter meta.
- Live and checked at https://www.projectnori.com (homepage + Ocotillo demo load over HTTPS).
- Still to do: real contact inbox (hello@projectnori.com is a placeholder; no email records exist for it yet), analytics if wanted, Paloma Café and Rally Strength demos.
