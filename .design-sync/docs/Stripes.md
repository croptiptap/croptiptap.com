---
category: Atoms
keywords: [stripes, glyph, icon, mark, decorative, service]
---

A 24×16 SVG of three skewed diagonal bars — the small mark on each service card (`.service-glyph`). Fills with `currentColor` by default so it inherits the surrounding text color; pass `color` to override.

Fixed size. Inside a `.service` card use `.service-glyph` — a 28×28 box absolutely positioned top-right (40px inset), accent-colored, that rotates on card hover. Elsewhere, set `color` on a wrapping element or pass `color` directly.

## Examples

```jsx
import { Stripes } from 'croptiptap';

<div className="service-glyph"><Stripes /></div>

<Stripes color="var(--ice)" />
```
