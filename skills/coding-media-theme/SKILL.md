---
name: coding-media-theme
description: Apply Coding Media’s shared typography, logo-derived palette, section spacing, and heading layout when creating or updating public website pages.
---

# Coding Media theme

- Use the homepage as the layout reference. Keep section titles centered above their descriptions and content. Card copy, lists, form fields, and FAQ answers can remain left aligned. Use split layouts where they help the visitor compare or act.
- Reuse `.container` for page width and gutters. Use `.section-head`, `.section-head__title`, `.section-head__desc`, and `.text-accent` from `src/styles/base.css` for the homepage heading treatment and its two-tone underline. Keep one H1 per page and use H2 for sections.
- Use Plus Jakarta Sans from `--font-sans`. Inherit the 16 px body and 1.6 line height. Use `--fs-lead` for intro copy and the shared heading classes for scale. Reserve compact type tokens for labels and captions.
- Use the tokens in `src/styles/tokens.css`. Keep white as the main background, use `--c-bg-soft` for quiet section bands, and use `--c-line` for borders and dividers. Use `--c-cta` for primary actions, `--c-primary` for large blue accents, and `--c-primary-strong` for small blue links on white. Use green for WhatsApp actions.
- For sections following the homepage rhythm, give each section `--page-section-padding` on both edges. Neighboring sections then contribute 100 px of combined vertical space. Account for the adjacency rules in `base.css` when styling sections. Use the shared button, form, and icon patterns before adding local variations.
- Check the layout at desktop and phone widths. Keep images legible when cropped, allow button groups to wrap, and keep visually centered headings above their content on phones.
