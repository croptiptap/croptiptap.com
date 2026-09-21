---
category: Sections
keywords: [partners, clients, logos, strip, ecosystem]
---

"Partners" — `<section class="section" id="partners">`: a `.section-head` over a `.partner-strip` grid (5 columns, 3 under 1100px, 2 under 720px) of `.partner` tiles. Each tile is text-only: the partner name in Space Grotesk with the relationship (`kind`) in small mono underneath; tiles brighten on hover.

Props: `t` — a `Copy` object; reads `t.partners.{idx,title,lede,items[]}` where each item is `{ name, kind }`. No logo images — this is a typographic strip by design.

Content is wrapped in `.reveal` — call `useReveal()` at your page root.

## Examples

```jsx
import { Partners, COPY, useReveal } from 'croptiptap';

function Page() {
  useReveal();
  return <Partners t={COPY.en} />;
}

const t = { ...COPY.en, partners: { ...COPY.en.partners, items: [
  { name: 'Manifest Network', kind: 'Core engineering' },
  { name: 'Hashlock', kind: 'Audits' },
  { name: 'Cosmos', kind: 'Ecosystem' },
]}};
<Partners t={t} />
```
