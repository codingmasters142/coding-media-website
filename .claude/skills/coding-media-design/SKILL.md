---
name: coding-media-design
description: Design system and UI/UX rules for the Coding Media website: colours, typography, spacing, section layout, buttons, icons, cards, images, responsive breakpoints, motion and accessibility. Use when building or restyling any page, section, component or CSS in this project, or when reviewing a screenshot of the site.
---

# Coding Media design system and UI/UX

The real values live in `src/styles/tokens.css` (tokens), `src/styles/base.css`
(type, buttons, sections, section heads), `src/styles/home.css` (cards, FAQ,
grids) and `src/styles/catalog-page.css` (service and case study pages, scoped
`.cd`). Always use a token or an existing class before writing a new value.
Owner rules with dates are in `CLAUDE.md` section 5 and the list at its end.
For copy and SEO, also follow the `coding-media-seo` skill.

## 1. Colour

| Use | Token | Value |
|---|---|---|
| Accent words, icon circles, highlights (logo top blue) | `--c-primary` | #1FA4DD |
| Links and hover | `--c-secondary` | #248ACC |
| Small blue text on white (contrast 4.8:1) | `--c-primary-strong` | #1679A6 |
| Buttons that go to a page (navy CTA, logo bottom blue) | `--c-cta` / hover `--c-cta-hover` | #194075 / #12304A |
| Footer and dark sections | `--c-navy` | #12304A |
| All text, headings included | `--c-text` | #323232 |
| WhatsApp buttons only | `--c-whatsapp` / hover | #15803D / #116A33 |
| Lines and card borders | `--c-line` | #E3EAF0 |
| Light tinted section background (owner, 4 Dec 2026) | `--tint` in catalog-page.css | #F3F3F3 |
| Errors | `--c-error` | #C2312B |

Rules:
- Text is #323232 everywhere. White text only on navy, blue or green fills.
  Do not use grey (#667085) for body or helper text on new work.
- Blue is for accents (heading accent words, icons, buttons, links), not for
  large fills or paragraphs.
- Flat colour. No new gradients except the existing two-tone bar under
  section titles.
- Never rely on colour alone to show status; pair it with text or an icon.
- Contrast: body text 4.5:1 or more; check any new colour pair.

## 2. Typography

- One family: Plus Jakarta Sans, self-hosted (`src/styles/fonts.css`), weights
  400, 600, 700. Never load another web font (case studies name client fonts
  in text only).
- Sizes come from tokens: `--fs-display` (H1, 36px, 53px from 900px),
  section titles `.section-head__title` (clamp 25.6px to 36px), `--fs-h3` and
  card titles (about 18px, bold), `--fs-lead` (17.3px intros),
  `--fs-body` 16px / 1.6, `--fs-small` 14px, `--fs-btn` 16px.
- Headings: bold, tight line height, slight negative letter spacing. Title
  Case for H1 and H2 headings; sentence case for buttons, labels and links.
- Accent words in a heading: `<span className="text-accent">` (logo blue).
- No eyebrow labels (small uppercase text above a heading) anywhere.
- Spell "catalog". Keep line length readable (max about 70 characters for
  paragraphs, `max-width` 640 to 720px on section heads).

## 3. Spacing and layout

- Container: `.container` (1200px + gutter `clamp(1rem, 0.5rem + 2.5vw, 2rem)`).
- Every section uses the `section` class: 80px top and bottom
  (`--section-y`, 48px at 640px and below). Never add padding of your own.
  Two plain sections in a row share one 80px gap; tinted sections keep both.
- The hero is the only exception: sized to fit the first screen.
- Section head (`.section-head`, centred; `.section-head--left` for split
  layouts): title with the short two-tone bar, then one description line.
  Every section heading has a description line.
- Spacing inside components: multiples of 4px; common gaps 12, 16, 24, 32, 48.
- Radius: `--radius-sm` 6px, `--radius` 12px, `--radius-lg` 20px (cards),
  999px for pills and buttons.

## 4. Components (reuse, do not duplicate)

| Need | Use |
|---|---|
| Button | `src/components/ui/Button.jsx` (`btn btn--primary/--secondary/--light/--link`, sizes) |
| Icon | `src/components/ui/Icon.jsx` (filled) or `LineIcon.jsx` (line). Free Flaticon UIcons only, kept as SVG paths; add new ones to `scripts/uicons/map.py` and regenerate. Keep the credit on the Terms page (not the footer) |
| Scroll-in fade | `src/components/ui/Reveal.jsx` (+ `stagger` class on lists) |
| Page meta | `src/components/ui/Seo.jsx` |
| Service-style section heads, FAQ, price example | `src/components/catalog/CdBlocks.jsx` (`Head`, `Faq`, `PriceExample`) |
| Feature or service cards | `.service-card` (+ `__head`, `__icon`, `__title`, `__text`) in home.css, inside `.services__grid` |
| FAQ accordion | `<details class="faq-item">` pattern from `src/components/home/FAQ.jsx` (works without JS) |
| Enquiry form | `src/components/home/ContactForm.jsx` |

Card rule: icon and title on one line, icon in a solid #1FA4DD circle with a
white icon, text and links underneath.

## 5. Buttons (owner, 5 Dec 2026)

- Every button: pill, 50px tall (`--btn-h`), 16px semibold, 24px side padding.
- Navy `--c-cta` for buttons that open a page; green `--c-whatsapp` only for
  buttons that open WhatsApp (with the WhatsApp icon); white with a grey
  border for the second choice.
- Approved labels, sentence case, verb first: "Get a free quote",
  "Chat on WhatsApp", "Call us", "See our work", "View all case studies",
  "Read the case study", "View our services", "Back to home",
  "Send on WhatsApp". Added by the owner on 6 Dec 2026: "Send enquiry"
  (WhatsApp, Our Services page), "Explore services" (scrolls to the grid),
  "Email your CV" (Careers), and on industry pages "Website enquiry", "Catalog enquiry" and "Discuss your project" (`ctaLabel`). Use a new label only when the owner asks for it.

## 6. Icons and images

- Icons: flat SVG through `Icon.jsx`. Never emoji, letters, arrow characters
  or icon fonts.
- Images: real client work only (owner, 5 Dec 2026). No drawn placeholders,
  no watermarked pictures, no stock photos posing as our work.
- WebP, `width` and `height` set, a smaller copy (`-640`/`-700`) through
  `<picture>` for phones, `loading="lazy"` below the fold, `fetchPriority="high"`
  on the hero image only. Descriptive alt text that names the client and work.
- Keep the client-supplied hero photo `public/brand/hero-man-laptop.webp`.
- Client logos: white cards on #F3F3F3, grayscale, colour on hover.
- Portfolio cards are plain pictures with no link (live client sites excepted).

## 7. Responsive

- Breakpoints used across the CSS: 1024px (3 to 2 columns), 900px (split
  layouts stack, mobile bottom bar appears), 760px and 640px (single column,
  smaller section space), 520px and below (tight phones).
- Grids: 3 columns desktop, 2 tablet, 1 phone.
- On phones the heading and buttons come before the hero image.
- Leave room for the app-style bottom bar (`MobileBar.jsx`) at 900px and below.
- Test at 1366px, 1024px, 768px and 375px: no horizontal scroll
  (`document.documentElement.scrollWidth === innerWidth`).

## 8. Motion

- Only `Reveal` fades and small hover lifts (translateY -2 to -4px). Easing
  `--ease`, 0.25 to 0.6s.
- Respect `prefers-reduced-motion` (handled in CSS). No autoplay carousels,
  no animated CTA boxes, no decorative animation for its own sake.

## 9. Accessibility and UX

- One H1 per page, then H2, then H3 in order.
- Keyboard: every control reachable, visible `:focus-visible` outline (3px logo
  blue). Links look like links.
- Forms: visible labels, clear required fields, errors in text with
  `role="alert"`, success in an `aria-live` region.
- Decorative graphics `aria-hidden="true"`; informative ones have alt text or
  `role="img"` with a label.
- Each section has one clear next step; the main enquiry action is always
  near (header WhatsApp button, mobile bottom bar, closing CTA).
- Server and browser must render the same markup (prerender + hydration):
  no `window` or `localStorage` reads during render.

## 10. Before you finish

1. Lint the changed files and run `npm run build`.
2. Open the page on the dev server (localhost:5173) at desktop and 375px,
   take screenshots, check console errors and horizontal overflow.
3. Compare against this skill: tokens used, section spacing, section head
   with description, button colours and labels, icons through `Icon.jsx`.
4. Log the change in `docs/CHANGELOG.md`; update `docs/FILE_MAPPING.md` for
   new files and `CLAUDE.md` for any new owner rule.
