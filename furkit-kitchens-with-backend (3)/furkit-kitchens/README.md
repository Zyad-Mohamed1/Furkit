# Furkit Kitchens — Landing Page

A premium, dark/white + gold, React landing page for a bespoke kitchen brand.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Navbar/       glass navbar, scroll state, mobile menu
    Hero/         full-bleed intro, parallax, scroll indicator
    About/        two-column story + floating stat card
    Services/     4 gradient-border service cards
    Portfolio/    masonry gallery + lightbox
    WhyChooseUs/  feature cards + animated counters
    Testimonials/ auto-sliding quote carousel
    CTA/          consultation call-to-action band
    Footer/       contact, social, copyright
    common/       Reveal (scroll animation), Counter, JoineryDivider (signature motif)
  styles/
    variables.css design tokens (color / type / spacing / motion)
    index.css     reset + shared utilities (buttons, containers, section titles)
  App.jsx
  main.jsx
```

## Swapping in real photography

Every visual panel (`.hero__plane`, `.about__image`, `.portfolio__texture`)
is currently a CSS gradient standing in for a photograph, so the project
runs with zero external image dependencies. To use real photos, replace the
relevant `background:` rule with `background-image: url(...)` and
`background-size: cover; background-position: center;` — the layout,
overlays and hover/zoom animations do not need to change.

## Notable interaction details

- **Signature motif** — a thin gold "joinery" line (see `JoineryDivider`)
  traces a dovetail-joint silhouette wherever a divider is needed, tying
  the page's motion language back to how the cabinets are actually built.
- Reduced-motion is respected globally via `prefers-reduced-motion`.
- Fully keyboard-navigable: focus-visible states on the gallery, lightbox
  closes with click-outside, dialog is labelled for screen readers.
