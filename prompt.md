Build a production-ready, visually unforgettable landing page for GOLDA Coffee — a premium ready-to-drink (RTD) coffee brand by Wings Food Indonesia.

---

## CONTEXT & PURPOSE

- Brand: GOLDA Coffee ("The Perfect Blend Brazilian Coffee with Belgian Milk")
- Target: Indonesian millennials aged 18–28, modern, active, urban
- Goal: Informational + promotional landing page. Drives brand awareness and product discovery
- Tone: LUXURY WARMTH — think specialty coffee shop meets premium magazine editorial. Rich amber and deep espresso browns, generous white space, confident typography

---

## AESTHETIC DIRECTION: "Molten Gold Editorial"

This page should feel like a premium coffee brand lookbook fused with a modern magazine.
The ONE thing visitors will remember: the rich, warm amber-gold color palette that feels genuinely luxurious — not flashy, but quietly expensive.

Design rules:

- Color palette: Deep espresso (#1A0F0A), warm cream (#FAF3E8), molten gold (#C8892A), and soft latte (#E8D5B0)
- Typography: Use a high-contrast serif for display headings (e.g. Playfair Display via Google Fonts) paired with a clean sans for body text (e.g. Inter)
- Layout: Full-bleed sections with asymmetric content blocks — never centered-only, alternate left/right rhythm
- Imagery: Use CSS-generated abstract shapes (circles, blurs, organic gradients) to simulate coffee swirl photography. No external image dependencies
- Motion: Subtle entrance animations using Framer Motion — fade up + slight Y translate on scroll. No jarring transitions
- Details that matter: grain texture overlay (CSS noise filter), gold dividers between sections, number stats displayed large in serif font

---

## PAGE SECTIONS (in order)

### 1. Hero

- Full viewport height
- Headline (serif, large): "The Perfect Blend" / subhead: "Brazilian Coffee. Belgian Milk. Zero Compromise."
- Animated CSS coffee cup illustration or abstract fluid shape in gold tones
- CTA button: "Discover GOLDA" (scrolls to product section)
- Subtle animated noise/grain overlay on background

### 2. Brand Story

- Two-column layout: left = large pull quote in serif, right = short paragraph
- Quote: "Born from the world's finest Brazilian coffee beans, crafted for those who demand more."
- One key stat callout: "40.5% RTD coffee growth in Indonesia (2012–2017)"

### 3. Product Showcase

- Horizontal card grid (2 products: Dolce Latte & Cappuccino)
- Each card: product name, flavor description, key differentiator badge, price (Rp 3.000 / 200ml)
- Cards use a warm amber glow effect on hover (box-shadow, no gradient)
- Dolce Latte: "Gold Standard Latte" — "Brazilian beans, Belgian milk, pure cane sugar"
- Cappuccino: "Gold Italian Roast" — "Caramelized roast, low acidity, silky foam texture"

### 4. Why GOLDA (Features/Benefits)

- Icon + text grid (3 columns, 2 rows = 6 features)
- Features: No preservatives, Aseptic packaging, Real cane sugar, Belgian milk, Brazilian beans, Stronger coffee ratio
- Icons: simple SVG icons, gold-colored
- Section background: deep espresso color (#1A0F0A) with cream text — this is the dark accent section

### 5. Testimonial / Social Proof

- Magazine-style pull quote layout
- One large stylized quote from a brand perspective or ambassador reference
- Use Aaliyah Massaid / Yesaya Abraham as ambassador reference (text only, no images)

### 6. CTA / Where to Buy

- Centered section with headline: "Find GOLDA Near You"
- Three pill buttons: Indomaret, Alfamart, Tokopedia (no real links needed — placeholder hrefs)
- Background: warm cream, large decorative serif letter "G" as watermark behind

### 7. Footer

- Minimal: GOLDA logo text, tagline, Wings Food copyright
- Social icons (Instagram @golda.id) as SVG

---

## TECHNICAL REQUIREMENTS

Framework: Next.js 14 with App Router (app/page.tsx)
Styling: Tailwind CSS v3 — extend config with custom brand colors
Animation: Framer Motion — use useInView for scroll-triggered entrance animations
Components: Break each section into its own component file under /components/sections/
Fonts: Load via next/font/google — Playfair Display (headings) + Inter (body)
Performance: Use next/image for any img tags, lazy load below-fold sections
Accessibility: Semantic HTML (main, section, h1/h2/h3), ARIA labels on interactive elements, sufficient color contrast
No external image dependencies — all visuals via CSS/SVG

Deliverable: Full working Next.js project structure with:

- app/page.tsx (main page)
- app/layout.tsx (font setup, metadata)
- components/sections/ (one file per section)
- tailwind.config.ts (brand color extensions)
- All animations and hover states fully implemented
