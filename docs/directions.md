# projectnori.com: Design directions

_Proposed 2026-12-18. Julian picks one; then we lock design tokens._

All three use free, self-hosted fonts and keep copy short. Each demo page keeps its own look; these directions style the projectnori.com "frame" around them (homepage, navigation, about, contact).

---

## A. Playground (recommended)
- **Mood:** curious, open, a bit playful. "Look at everything we can make."
- **Big idea:** the homepage is a calm dot-grid canvas with the demo sites floating on it as live preview cards. Drag or scroll to roam; hover or tap a card to see it come alive; click to enter. A "list view" toggle gives a plain, keyboard-friendly list of the same demos.
- **Type:** Cabinet Grotesk (display, Fontshare) + General Sans (text, Fontshare).
- **Palette:** canvas #F5F3EE, ink #141414, grid dots #D6D2C8, one accent nori green #2F5D3A, hover highlight #E8FF6B. Color mostly comes from the demo cards themselves.
- **Layout:** full-bleed canvas hero, then a short "how it works" strip and a contact block.
- **Motion:** cards ease in with a gentle stagger (300 ms), subtle magnetic hover, smooth drag inertia. Reduced motion = static grid.
- **Draws from:** Flim (infinite canvas), Option5 (hover previews), Tesoro / Hurry Up and Have Fun (color from the work).
- **Why recommended:** it puts "browse the demos" (your main goal) on the very first screen, and it's the hook. Risk: hardest to make fast and accessible, which the list view and careful build handle.

## B. Kinetic Type
- **Mood:** bold, confident, editorial. "These people have taste."
- **Big idea:** near-monochrome pages with huge animated headlines. The demo list is giant type, one line per demo ("Restaurant", "Coach", "Shop"...), and hovering a line slides a live preview of that demo across the screen.
- **Type:** Unbounded (display, Google Fonts) + Instrument Sans (text, Google Fonts).
- **Palette:** paper #FAFAF7, ink #0E0E0E, gray #8A8A85, single accent signal orange #FF4D1F.
- **Layout:** strict grid, lots of whitespace, type-led sections.
- **Motion:** letters roll and split on hover (200-300 ms), headlines reveal line by line on scroll.
- **Draws from:** Habito Studio (dynamic type), Option5 (hover preview), Ruul / Sandbar (minimal copy).
- **Trade-off:** very clean and fast; slightly less "wow" on mobile, where hover doesn't exist (we'd use tap-to-preview).

## C. Nori Sheet
- **Mood:** crafted, warm, Japanese-inspired calm. "Thoughtfully made."
- **Big idea:** leans into the name. Deep seaweed-dark pages with rice-paper cards; each demo is a "sheet" that slides up and stacks as you scroll, with a single drawn line (like a brush stroke) guiding you from one demo to the next, plus a "Demo 2 of 6" progress marker.
- **Type:** Fraunces (display, soft serif, Google Fonts) + Satoshi (text, Fontshare).
- **Palette:** seaweed #12190F, rice paper #F2EEE3, moss #4E6B3A, wasabi accent #B9D85A.
- **Layout:** one demo per screen, guided scroll tour.
- **Motion:** sheets stack with spring easing (350 ms), guiding line draws on scroll.
- **Draws from:** Kayenta (guiding line), Emons (guided, numbered scroll), Dave Holloway (calm after the hook).
- **Trade-off:** most distinctive brand story; more linear, so visitors see demos one at a time instead of all at once.

---

## Demo site types (pick 3 to start)
Each is a fictional business, all content made by Claude.
1. Restaurant or cafe: menu, hours, reservations
2. Fitness coach or gym: programs, testimonials, booking
3. Local service (landscaper, barber, plumber): services, quote request, service area
4. Boutique shop: product grid, product page, cart feel
5. Creative portfolio (photographer, artist): gallery-first
6. App or startup launch: product story, pricing, waitlist
7. Event or wedding: schedule, RSVP, venue

Suggested first three: Restaurant, Fitness coach, Local service. They're the most common small-business clients in San Antonio and show three different jobs (appetite, trust, leads).

## Chosen direction
**A. Playground**, picked by Julian on 2026-12-18. Tokens locked in `src/styles/tokens.css`.
