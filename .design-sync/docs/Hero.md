---
category: Sections
keywords: [hero, landing, headline, cta, aurora, mountains, above the fold]
---

Full-viewport opening section (`<section class="hero" id="top">`, `min-height: 100vh`): a `.hero-bg` backdrop (optional aurora blobs, `<Mountains/>`, grain) under a `.hero-content` column with the mono `.eyebrow`, an `<h1>` whose two `<em>` fragments get the accent color, the `.hero-sub` paragraph, and a `.hero-cta-row` with a primary (`btn btn-primary`, mailto) and secondary (`btn`, `#work`) button.

Props:

- `t` — a `Copy` object (`COPY.en` / `COPY.fr`); reads `t.hero.*`.
- `tweaks` — `{ aurora?: boolean }`. `aurora: true` renders the three drifting, blurred color blobs behind the mountains. Always pass an object (the site passes its `window.__TWEAKS`).

Unlike the other sections, the hero's `.reveal` elements already carry `.in`, so it is visible without `useReveal()`. Put it first on the page; the nav sits above it.

## Examples

```jsx
import { Hero, COPY } from 'croptiptap';

<Hero t={COPY.en} tweaks={{ aurora: true }} />

// French, no aurora
<Hero t={COPY.fr} tweaks={{}} />
```
