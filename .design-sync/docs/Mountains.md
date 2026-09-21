---
category: Atoms
keywords: [mountains, backdrop, hero, decorative, silhouette, laurentian]
---

Decorative three-layer mountain silhouette (a Laurentian / Eastern Townships skyline with a communications tower and blinking beacon). It is the hero backdrop: absolutely positioned, anchored to the bottom of its parent, 44vh tall, `aria-hidden`.

It only reads correctly inside a `position: relative` container with a fixed height — the site puts it inside `.hero-bg` (which also carries the optional `.aurora-layer` blobs and a `.grain` overlay). Outside `.hero` you must give the parent a height and `position: relative`, or the layer collapses.

Takes no props. Purely visual; intentionally static apart from the beacon.

## Examples

```jsx
import { Mountains } from 'croptiptap';

// Hero-style backdrop (how the site uses it)
<section className="hero">
  <div className="hero-bg">
    <Mountains />
    <div className="grain" />
  </div>
  <div className="hero-content">…</div>
</section>

// Standalone banner
<div style={{ position: 'relative', height: 360, overflow: 'hidden' }}>
  <Mountains />
</div>
```
