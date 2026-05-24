---
name: dan-richards-design
description: Use this skill to generate well-branded interfaces and assets for the Dan Richards editorial design system, either for production or throwaway prototypes/mocks/decks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# Dan Richards Design System

Read `README.md` for the brand context, content fundamentals, visual foundations and iconography.
Read `colors_and_type.css` for the canonical tokens — **always link this file, never inline tokens**.
Browse `ui_kits/general/` for applied component patterns (header, hero, card, form, footer). Lift the JSX components and `kit.css` rules — they're written to be portable.

## When invoked

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out of `assets/` and create static HTML files for the user to view. Always link `colors_and_type.css` relatively; never re-declare the tokens.

If working on production code, copy the tokens, fonts, and component patterns and read the rules in `README.md` to become an expert in designing with this brand.

If invoked without further guidance, ask the user what they want to build, then act as an expert editorial designer.

## House rules (the short version)

- **Plum on cream.** Two colours carry 80% of any composition. Violet is the single accent.
- **Display is serif, body is sans, meta is mono.** Don't mix.
- **One italic word per headline, max** — and that word goes violet automatically.
- **No emoji. No gradients. No bouncy springs. No grey shadows.**
- **One eyebrow + one display headline + one supporting paragraph.** That's the canonical block.
- **One one-shot accent per artifact** — marigold, rose, or seafoam. Never together.

## Substitutions in play (flag to the user)

- Fonts load from Google Fonts via `@import` — local WOFF2s pending.
- Icons substituted with Lucide @ 1.5px stroke — no house set was supplied.
- Logo & sigil are type-derived placeholders — pending real mark.
