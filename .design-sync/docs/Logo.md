---
category: Atoms
keywords: [logo, wordmark, brand, nav, footer]
---

The Croptiptap wordmark as an `<img>` (inlined PNG, `alt="Croptiptap"`). Two sizes exist in the stylesheet, selected by `className`:

- `nav-logo` (default) — 22px tall (20px under 860px), used in the sticky nav.
- `footer-logo` — 18px tall (22px under 720px), used in the footer.

Both classes also apply `filter: invert(1) hue-rotate(180deg)` on the light theme so the dark-on-transparent PNG reads as ink.

Wrap it in an `<a href="#top">` in a nav. Don't add your own sizing; pick one of the two classes.

## Examples

```jsx
import { Logo } from 'croptiptap';

<a href="#top" aria-label="Croptiptap"><Logo /></a>

<Logo className="footer-logo" />
```
