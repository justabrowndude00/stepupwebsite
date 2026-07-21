# StepUp — Landing Page Build Prompt
*(Paste everything below into Google Antigravity)*

## Quick reference — what changed from the source ad

| Reference (bakery ad) | StepUp version |
|---|---|
| 3 stacked chocolate-dipped cookies | Cane (top) → Walker (center, holds badge) → Mobility scooter (bottom, anchors base) |
| Bubble wordmark "SWEEEEET!" | Bubble wordmark "STEP UP!" |
| Green pill: "FROM $12" | Green pill: "ALWAYS FREE" |
| Tagline: "Freshly crafted treats, made just for you" | Tagline: "Freedom to move, made possible for you." |
| Trust badge: "(4.8) since 1985" | Trust badge: "(2026) since launch" *(swap in real year/stat)* |
| 3 small circular ingredient thumbnails | 3 small circular detail shots: grip, wheel, cane handle |
| No nav bar in reference | New nav bar: home icon · Our Mission · Get Involved · Merchandise · Contact · Instagram/TikTok/LinkedIn |

---

## 1. Context

You are building the marketing landing page for **StepUp**, a joint initiative between **McMaster University** and the **Canadian Gerontological Association (CGA)**. StepUp gives away **free walkers, mobility scooters, and canes to older adults across Canada**. It's funded entirely by business sponsorships: local and national businesses pay to have their logo displayed on a piece of equipment (similar to a race car carrying sponsor decals), and that's what makes the program free for recipients.

The emotional tone matters as much as the layout: this should feel warm, energetic, and generous — like the reference ad — but never clinical, sterile, or like a hospital pamphlet. The audience includes older adults themselves, their adult children, and prospective business sponsors, so it needs to read as trustworthy and dignified as well as fun.

## 2. Goal

Build one responsive landing page. The **hero section must closely replicate the exact composition, energy, and layout logic of a reference bakery ad** (broken down in full below), re-skinned for mobility equipment. On top of that hero, add a **navigation bar** (the reference has none) and light supporting sections so every nav link has somewhere real to go.

Prioritize fidelity to the reference's layout/composition rules over inventing a new layout — the adaptation should happen in *content and material styling*, not in structure.

## 3. Reference hero — exact breakdown (source of truth)

- **Background:** a flat, warm gold field, no gradient — sampled at `#ECBE72` across the entire canvas.
- **Hero wordmark:** an enormous, puffy, rounded bubble-letter word in pure white (`#FFFFFF`), bold and chunky (no outline), positioned behind the product stack so the products crop across it. It reads as one big exclamatory word.
- **Product stack:** three round items cascading diagonally with alternating rotation, overlapping each other, floating (no ground/shadow context beyond a soft contact shadow):
  - Top item: smaller, rotated clockwise roughly 15–20°, sitting upper-center-right, cropped by the top edge of the frame.
  - Middle item: rotated counter-clockwise roughly 10–15°, crossing front-and-center, largest visual overlap with the other two, hosts the pill badge.
  - Bottom item: largest, rotated clockwise roughly 10–15°, anchoring the bottom of the composition, cropped by the bottom edge.
  - All three share one warm, soft top-left light source and consistent color grading (chocolate dip sampled near `#381606`, cookie body sampled `#F7DBC3` to `#BF9B89`).
- **Pill badge:** a dark forest-green oval (sampled `#345D4A`), overlapping the middle product, containing two lines: a small cream/white label word on top, and a large bold word below it in a warm champagne-gold accent (sampled ~`#E0C283`).
- **Tagline:** bottom-left, two short lines, white, medium weight, friendly sans-serif.
- **Trust badge:** bottom-center, a bold value in parentheses, with a smaller caption line beneath it, both white.
- **Detail thumbnails:** bottom-right, three small overlapping circular close-up photos.

## 4. StepUp content adaptation

- **Product stack, top → bottom:** **cane → walker → mobility scooter.** The walker takes the "hosts the badge" middle position because it's the most instantly recognizable mobility-aid silhouette. The scooter anchors the bottom because it's the widest/heaviest item and reads well as a base. The cane takes the top slot — its thin shape works naturally as a diagonal accent, similar to how the smallest cookie recedes at the top.
  - **Material/art direction (important):** render or source these as isolated cutouts (transparent background) in **warm, dignified materials** — think matte charcoal or brushed-copper frames, cream or rose-gold accents, padded tan or burgundy grips — *not* the cold chrome/white/clinical-blue look of typical medical-supply photography. The goal is "premium, well-made object," not "hospital equipment."
- **Hero wordmark:** **"STEP UP!"** in the same puffy bubble font, same white, same behind-the-stack placement. (Note: the brand name is one word, "StepUp." This stylizes it as two words for visual rhythm, matching how the reference stretches "SWEEEEET!" across multiple lines. If strict brand consistency matters more than the visual rhythm, use "STEPUP!" instead — flag this as an easy toggle in code.)
- **Pill badge:** keep the same forest-green pill, same position (overlapping the walker). Text: small cream label **"ALWAYS"** above, large champagne-gold **"FREE"** below — mirroring "FROM" / "$12" exactly in weight and hierarchy.
- **Tagline (bottom-left, white, two lines):** *"Freedom to move, / made possible for you."*
- **Trust badge (bottom-center):** *"(2026)"* bold, *"since launch"* caption beneath — placeholder for the real founding/launch year. Alternative if an impact number becomes available: *"(1,000+)"* / *"Canadians helped"* — build it as a single easily-editable variable so either works.
- **Detail thumbnails (bottom-right, 3 small circles):** close-up shots of (1) the walker's handgrip, (2) the scooter's wheel/control panel, (3) the cane's handle — echoing the reference's three ingredient/texture close-ups rather than repeating the hero photos verbatim.
- **Sponsor-logo storytelling (optional nice-to-have):** since the whole funding model is businesses advertising on the equipment, consider a few small blank circular decal placeholders on the walker/scooter frame in the render (like sponsor decals on a race car), and a one-line callout near the mission section: "Made free by local business sponsors." Keep this subtle in the hero — don't let it compete with the main composition.

## 5. Navigation bar (new — not present in the reference)

Add a bar across the top of the hero, in the same rounded/bubbly visual language as the rest of the page (e.g., a cream/white rounded-pill container with a soft shadow, floating with a small margin from the top edge — echoes the pill badge shape and keeps continuity with the bubble font's roundness).

- **Far left:** a circular home-icon button (house glyph) linking to the top of the page.
- **Center-left cluster:** nav links, left to right: **Our Mission · Get Involved · Merchandise · Contact.** Dark green or espresso-brown text on the cream pill for contrast, medium weight, generous letter-spacing, underline or soft-pill hover state.
- **Far right:** three circular icon buttons for **Instagram, TikTok, LinkedIn**, evenly spaced, simple consistent outline-icon style.
- **Mobile (<768px):** collapse the four nav links into a hamburger menu; keep the home icon and socials visible, or fold everything but the home icon into the menu — your call, just keep it usable at 375px width.

## 6. Design tokens

**Color** (sampled directly from the reference image):
- `--gold-bg: #ECBE72` — page/hero background
- `--white: #FFFFFF` — wordmark, tagline, trust badge
- `--pine-green: #345D4A` — badge pill, primary accent for buttons/links
- `--champagne: #E0C283` — badge accent word, secondary highlights
- `--espresso: #381606` — deep shadows, dark accents, footer background option
- `--warm-sand: #E3B999` — secondary/product accent, upholstery tones

**Type:**
- Display/wordmark: **Fredoka** (600/700) — puffy, rounded, matches the reference bubble letterform closely. (Alternative: Baloo 2.)
- Body/nav/UI: **Nunito** (400/600/800) — rounded, warm, and importantly *highly legible at larger sizes*, which matters given the audience skews older. Minimum body size should be 16px, prefer 18px for primary copy.

**Layout concept:** hero fills the first viewport; wordmark sits behind a diagonally cascading product stack; badge overlaps the stack's center; tagline bottom-left, trust stat bottom-center, detail thumbnails bottom-right — all matching the reference's exact zoning.

**Signature element:** the cascading cane → walker → scooter stack, rendered in warm/dignified materials, breaking through the "STEP UP!" wordmark — this is the one moment doing the most emotional work (bakery-ad energy repurposed for dignity and independence), so keep everything else around it restrained.

## 7. Below-the-fold sections (lightweight — just enough for the nav to work)

- **Our Mission:** 2–3 sentences on the McMaster × CGA partnership and the sponsor-funded model.
- **Get Involved:** three clear paths as cards or buttons — request a free device, become a business sponsor (logo placement), volunteer/donate.
- **Merchandise:** a small placeholder grid (3–6 items) for branded StepUp merch, framed as an additional way to support the program.
- **Contact:** simple form (name, email, message) plus a partnerships email, in the footer.

Keep these sections using the same token system (colors/type) so the page feels like one product, but they don't need hero-level polish — the hero is the priority.

## 8. Constraints

- **Stack:** default to a single static site — `index.html` + `styles.css` + `script.js`, using Tailwind via CDN if helpful. If you'd rather use React/Next.js, that's fine too, just keep it a single deployable app.
- **Fonts:** load Fredoka and Nunito from Google Fonts.
- **Responsiveness:** must degrade cleanly to 375px — nav collapses to a hamburger, hero stack either scales down proportionally or restacks vertically, tagline/trust-stat/thumbnails move to stack below the product art instead of beside it.
- **Accessibility (non-negotiable given the audience):** semantic HTML throughout; alt text on every image/icon; visible keyboard focus states; aria-labels on icon-only buttons (home, socials); WCAG AA contrast checked specifically for white text on the `#ECBE72` gold background; respect `prefers-reduced-motion` for any hover/scroll animation.
- **Assets:** no real product photography exists yet. Use clearly-labeled placeholder `<img>` tags (or simple isolated SVG/silhouette stand-ins) for the cane/walker/scooter at the rotation, scale, and position described above, so real photography can be dropped in later without touching layout code. Same for the three detail thumbnails and the home/Instagram/TikTok/LinkedIn icons (simple outline SVGs are fine).
- **Performance:** this is a marketing page — keep it light, optimize any images, avoid unnecessary dependencies.

## 9. Verification checkpoint

Before writing code, give me a short plan: how you'll structure the files, which layout technique you'll use for the diagonal overlapping stack (e.g., absolute positioning within a relative container vs. CSS transforms), and how you'll handle the placeholder product images. Pause for my confirmation on that plan.

Once the hero is built, take a screenshot and self-check it against Section 3/4 above: background color, wordmark legibility and position, stack composition and rotation direction, badge copy and color, tagline copy, trust stat, and thumbnail trio. Then take a second screenshot at a mobile viewport (375px) to confirm the responsive behavior before moving on to the below-the-fold sections. Pause for my review before considering the build final.
