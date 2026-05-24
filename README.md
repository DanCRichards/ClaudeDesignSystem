# Dan Richards Design System

An **editorial, warm, plum-and-cream** design system with a signature **violet italic** display treatment. Built for high-end long-form interfaces — think publication, prospectus, founder letter — applied to product surfaces.

> *This is a test design system.* It was bootstrapped from a single tokens repo and is intentionally lean: no product UI is shipped against it yet, so this kit defines the **visual foundations** and a small **General UI kit** that demonstrates the look applied to common patterns (header, hero, cards, forms, buttons, dialog).

---

## Sources

This system was generated from material the user provided:

- **GitHub:** [`DanCRichards/ClaudeDesignSystem`](https://github.com/DanCRichards/ClaudeDesignSystem) — single-file tokens repo containing `colors_and_type.css` plus a one-line README. **All visual decisions in this kit are derived from that file.** If you want to do better work for this brand, browse that repo for any updates, or ask the user for a product codebase / Figma library that demonstrates the tokens applied to real screens.

No Figma, no product codebase, no slide template, and no logo assets were provided. Anywhere this kit needed something the source didn't define (logo wordmark, icon set, sample copy, screen layouts) the choice was **inferred from the token vocabulary** and is flagged in the relevant section below.

---

## Index — what's in this folder

| File / folder | What it is |
|---|---|
| `README.md` | This document — brand context, content & visual foundations, iconography. |
| `colors_and_type.css` | **Source of truth** for tokens. Import this from any HTML you ship. |
| `SKILL.md` | Agent-Skill manifest so this folder can be loaded as a skill in Claude Code. |
| `assets/` | Logo wordmark + sigil SVGs, generic illustration placeholders. |
| `preview/` | Small HTML cards used by the Design System tab (palette, type, components…). |
| `ui_kits/general/` | **General UI kit** — `index.html` plus JSX components (Header, Hero, Card, Button, Form, Dialog…). The applied look. |
| `fonts/` | *(empty)* Fonts ship from Google Fonts via `@import` in `colors_and_type.css`. To go offline, download WOFF2s from fonts.google.com for **Instrument Serif**, **DM Sans**, **DM Mono** and swap `@import` for `@font-face`. **Flagged** — see *Substitutions* below. |

---

## Brand at a glance

- **Tone of voice.** Quiet authority. Editorial, considered, lower-case-friendly headlines with a *single italic word* doing the emotional work.
- **Color story.** Deep **plum** on warm **cream**. **Violet** is the one accent that earns its keep — used for the italic display word, the sigil, the link underline. Marigold / rose / seafoam exist as one-shot accents; use one per artifact, never together.
- **Type.** **Instrument Serif** at display sizes (and only at display sizes — the wide, sharp italic is the whole point). **DM Sans** for body. **DM Mono** for meta, captions, eyebrows.
- **Surfaces.** Cream paper with a slightly warmer "paper" tier for cards. Plum is the inverse — used for full-bleed hero sections and footers. **No gradients.**
- **Restraint.** Small radii. Soft, low-opacity shadows tinted with the plum hue, never grey. Hairline rules in a warm khaki (`--dr-rule`) on cream; in `--dr-plum-line` on dark.

---

## CONTENT FUNDAMENTALS

The system doesn't ship product copy, so this section is the **prescription** implied by its type system — large display serif with italic accents wants a particular voice.

### Voice & tone

- **Editorial, not corporate.** Sentences that could appear in a quarterly letter or a long-form essay. Confident, unhurried, comfortable with a comma.
- **Specific over generic.** "Eighty-three founders, twelve sectors, one thesis" beats "Trusted by industry leaders."
- **One italic word per headline, max.** The italic carries meaning — the noun being defined, the surprising verb, the proper name. Never italicise filler.
- **Use "we" for the maker, "you" for the reader.** "We started this because *you* deserved better tools." Avoid "users", "customers", "individuals".
- **No exclamation points.** Confidence doesn't need a sales tag.

### Casing

- **Headlines: sentence case.** "The quiet patience of *compounding*." Not Title Case, not ALL CAPS.
- **Eyebrows: ALL CAPS with wide tracking** (`--tracking-eyebrow: 0.2em`). One to three words. Acts as a mini-masthead — pairs with the `dr-eyebrow` rule that draws a 28px violet leader.
- **Meta / labels: mono, sentence case.** "Issue 04 · Spring 2026"

### Punctuation

- Use the **em dash** (—) generously for editorial breath. The narrow no-break space around it is optional but nice.
- Use the **interpunct** (·) to separate meta items: `By Dan Richards · 8 min read · Issue 04`.
- **Smart quotes always.** "Curly", 'curly', never straight.
- **No emoji.** Not part of the vocabulary. Use a `dr-eyebrow` violet leader, a marigold dot, or a mono `→` for accent instead.

### Examples

| Surface | ✅ Yes | ❌ No |
|---|---|---|
| Page title | The quiet patience of *compounding*. | 🚀 10x Your Growth! |
| Eyebrow | ISSUE 04 · SPRING 2026 | Latest Article 📝 |
| CTA | Read the letter | CLICK HERE NOW |
| Meta | By Dan Richards · 8 min read | Posted by Dan |
| Empty state | Nothing here yet — your first entry will live here. | No items found. |

---

## VISUAL FOUNDATIONS

### Color

- **Foundation:** `--dr-plum` (`#2E1A4A`) on `--dr-cream` (`#F4ECDD`). These two carry ~80% of any composition. Card / elevated surface is `--dr-paper` (`#FAF4E6`) — barely warmer than cream, just enough to lift.
- **Accent:** `--dr-violet` (`#6B3DD9`). Reserved for: the italic word in display type, links, the focus ring, the brand sigil, one CTA per screen. **Never** use it as a large fill.
- **One-shot accents:** marigold `#E0A93B` (positive / boost), rose `#C8567E` (deficit), seafoam `#4DA89E` (reference). **One per artifact.** They never appear together. Use them as a single dot, a single chart series, a single underline — not as fills.
- **No gradients.** None. The warmth of the paper and the depth of the plum are doing the gradient work.

### Type

- Display sizes are **big** (`clamp(72px, 9vw, 156px)` at the top). The serif's wide italic needs room — under ~36px it loses its character; use DM Sans there.
- **Italic = violet, always.** `em` inside a display heading is auto-styled to `font-style: italic; color: var(--dr-violet)`. Don't override.
- **Eyebrow rule.** `.dr-eyebrow` draws a 28px × 1.5px violet leader before the text. Use it above headlines, above section starts, above metadata blocks.
- **Mono for meta only.** DM Mono at 13px with 0.06em tracking — bylines, timestamps, version numbers. Never as body.

### Backgrounds

- **Full-bleed flat colour** — cream, paper, or plum. No images behind text by default.
- **No textures or patterns.** No noise, no halftone, no scribbled illustrations. The warmth of cream is the texture.
- **Imagery, when used,** is warm-toned, slightly desaturated, with deep shadows — think editorial photography, mid-format film. Not stock, not glossy product shots. Cool / blue imagery clashes with the cream and should be avoided or warmed in post.
- **Hero sections** can be full-bleed plum with cream text — this is the inverse surface (`--bg-inverse` / `--fg-inverse`).

### Spacing

- **4px base unit.** The scale is conservative: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- Long-form prose lives in `--container-narrow` (680px). Product surfaces in `--container-base` (960px) or `--container-wide` (1180px).
- **Generous vertical rhythm.** Sections breathe with `--space-16` / `--space-20` between blocks. The system does not pack content.

### Borders & rules

- **Hairlines, always.** Border widths are 1px (rules) or 1.5px (the eyebrow leader). Never thicker.
- **Warm border colours.** `--border-default: var(--dr-rule)` is `#D6CBB6` — a khaki. Don't use neutral grey; it goes muddy against the cream.
- **Cards have a 1px `--border-subtle` border, no shadow by default.** Lift with `--shadow-1` or `--shadow-2` only when interactive or floating.

### Corner radii

- **Restrained.** `--radius-sm` (4px) on inputs, `--radius-md` (6px) on buttons, `--radius-lg` (10px) on cards. `--radius-xl` (16px) reserved for hero panels and the dialog surface. `--radius-pill` for chips / tags only.
- **No fully-rounded everything.** The serif typography demands some squareness in the chrome around it.

### Elevation / shadows

- Four soft, **violet-tinted** shadow tiers (`rgba(31, 18, 53, …)`). Never grey or pure-black drop shadows — they read dirty on cream.
- `--shadow-1` — resting card. `--shadow-2` — hover lift. `--shadow-3` — popover / menu. `--shadow-4` — modal / dialog.
- `--shadow-inset` provides a 1px violet-tinted inner border for pressed states or input wells.

### Motion

- **Fast & honest.** `--dur-fast: 120ms` for tap response, `--dur-base: 200ms` for hovers and small reveals, `--dur-slow: 360ms` only for modal entrance / page transition.
- Easing is `--ease-emphasised` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances — soft overshoot. `--ease-standard` for hovers.
- **No bounces, no springs.** No parallax. Reveals are fade + 4–8px translate, that's it.

### Interactive states

- **Hover** = color shift, not transform. Buttons darken to `--accent-hover`. Links swap underline to currentColor and shift to `--dr-plum`. Cards lift from `--shadow-1` to `--shadow-2` with a 200ms ease. **No scale-up.**
- **Active / pressed** = `--accent-pressed` and an optional `--shadow-inset`. **No scale-down.**
- **Focus** = 2px outline in `--focus-ring` (violet at 40% alpha) with 2px offset. Always visible.
- **Disabled** = opacity 0.5, no other change.

### Transparency & blur

- **Use sparingly.** Overlays are flat plum at ~70% alpha (`rgba(31, 18, 53, 0.7)`) — no blur on cream because the warmth is the point and blur cools it.
- **Sticky headers** may use a 92% cream with no blur. If blur is needed (large image gallery behind), use `backdrop-filter: blur(12px) saturate(110%)` to keep the warmth.

### Layout rules

- **One eyebrow + one display headline + one supporting paragraph** is the canonical block. Don't stack two display headlines.
- **Asymmetric grids encouraged** — display headline left-aligned at 7/12, supporting prose at 4/12 offset by 1. Centred everything feels brochure-ware; this system isn't that.
- **Sticky elements** are limited: the masthead, optionally a side rail with the eyebrow + reading progress. Never sticky CTAs.

---

## ICONOGRAPHY

**No icon set was provided** with the source repo. The token file makes no reference to a font icon library, sprite, or SVG kit.

### Substitution — flagged ⚠

For any iconography in mockups generated against this system, use **[Lucide](https://lucide.dev)** via CDN at **1.5px stroke weight** (matching the brand's hairline rules) in `currentColor`. Lucide's geometric, even-weight construction reads as quiet and confident — consistent with the editorial voice. Heroicons and Phosphor are reasonable alternatives but skew either too utilitarian (Heroicons) or too playful (Phosphor outline).

```html
<!-- CDN, one-line drop-in -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<i data-lucide="arrow-right" style="width:18px;height:18px;stroke-width:1.5"></i>
<script>lucide.createIcons();</script>
```

**Action requested:** if Dan Richards (the brand) ships with a custom icon set, please attach it and I'll swap Lucide out.

### Emoji & unicode

- **Emoji: not used.** Anywhere. They clash with the editorial register.
- **Unicode is welcome** as typographic ornament:
  - **`→`** (U+2192) — inline "read more" cue, mono, violet.
  - **`·`** (U+00B7) — interpunct for meta separators.
  - **`—`** (U+2014) — em dash, generously.
  - **`§`** (U+00A7) — section mark, in eyebrows ("§ 04 · ACQUISITIONS").
  - **`✦`** (U+2726) — sparingly, as a section ornament.

### Logo & sigil

- **No logo file was provided.** A wordmark and a sigil ("DR" with the R italicised in violet) have been generated as `assets/dr-wordmark.svg` and `assets/dr-sigil.svg`, derived directly from the type system. These are **placeholders** intended to be replaced with the real mark — they exist so the kit doesn't ship with empty `<img>` slots.
- **Action requested:** please attach the real logo / sigil if one exists, and I'll swap them.

---

## Substitutions & open questions

These items were inferred. Please confirm or replace:

1. ⚠ **Font files.** Fonts load from Google Fonts via `@import` in `colors_and_type.css`. `fonts/` is empty. If you want offline / privacy-respecting hosting, please confirm and I'll inline WOFF2s and swap to `@font-face`.
2. ⚠ **Icon set — Lucide @ 1.5px stroke.** No icon system was supplied. Lucide is the substitute. Swap if you have a house set.
3. ⚠ **Logo & sigil.** Generated from the type system as a placeholder. Replace with the real mark.
4. ⚠ **No product UI.** No app, marketing site, or slide template was supplied. The `ui_kits/general/` kit demonstrates the *visual system* on canonical patterns (header, hero, cards, form, dialog) — it is not a recreation of an existing product. If you have a product codebase or Figma file, attach it and I'll build a faithful UI kit.
5. ⚠ **Tone & content rules** were inferred from the type system. Please confirm or send 2–3 reference pieces of real copy so the voice section can be tightened.
