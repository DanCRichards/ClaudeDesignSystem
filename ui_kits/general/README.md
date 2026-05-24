# General UI kit — Dan Richards

The visual system applied to an **editorial publication** — masthead, hero, issue grid, newsletter signup, footer. **This is a generic application of the system, not a recreation of an existing product.** No product codebase, Figma, or screenshot was supplied with the source repo.

## Files

| File | What it is |
|---|---|
| `index.html` | The applied kit — open this. |
| `kit.css` | Component-level styles, layered on top of `../../colors_and_type.css`. |
| `Masthead.jsx` | Sticky header — wordmark + nav + subscribe CTA. |
| `Hero.jsx` | Full-bleed plum hero with eyebrow + display headline + italic accent + lead + dual CTA. |
| `IssueCard.jsx` | Article entry card. Pass `accent` (substring of `title`) to italicise + violet-tint that word. |
| `Newsletter.jsx` | Subscribe block on the paper surface with focus + sent states. |
| `Footer.jsx` | Inverse-surface footer with sigil + columns + colophon. |

## Patterns demonstrated

- The canonical block: **eyebrow + display headline + lead + one CTA**.
- The italic-violet accent inside display type, used at three different scales.
- The inverse surface (full-bleed plum) for the hero and the footer.
- Card hover = box-shadow lift + border-color shift to violet 40. **No transform.**
- The interpunct (`·`) for meta separators; the mono caption for byline + read time.
- Sticky masthead with translucent cream (no blur — keeps the warmth).

## Caveats

- ⚠ Not a recreation. If you have a real product (marketing site, app, docs), attach it and I'll rebuild this kit against the real surfaces.
- ⚠ Newsletter "Subscribed" success uses the marigold accent for the checkmark; that's a system-consistent choice but worth confirming.
- ⚠ No iconography is used in the kit. If you have a house icon set, I'll bring it in (currently the system substitutes Lucide @ 1.5px).
