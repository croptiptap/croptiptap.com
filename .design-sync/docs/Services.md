---
category: Sections
keywords: [services, focus, cards, grid, tags, offering]
---

"Where we focus" — `<section class="section" id="services">`: a `.section-head` (mono index line beside an `<h2>` + `.lede`) over a `.service-grid` of 2×2 (1 column under 860px) `.service` cards: a `<Stripes/>` glyph, the `— 01` number, `<h3>`, body paragraph and a row of `.tag` pills.

Props: `t` — a `Copy` object; reads `t.services.{idx,title,lede,items[]}` where each item is `{ num, title, body, tags[] }`. To show your own offering, pass a copy object whose `services.items` you replaced (spread `COPY.en` and override `services`).

Content is wrapped in `.reveal` — call `useReveal()` at your page root or the section stays invisible.

## Examples

```jsx
import { Services, COPY, useReveal } from 'croptiptap';

function Page() {
  useReveal();
  return <Services t={COPY.en} />;
}

// Custom items, same layout
const t = {
  ...COPY.en,
  services: {
    ...COPY.en.services,
    items: [
      { num: '01', title: 'Protocol design', body: 'Consensus, upgrades, tokenomics.', tags: ['Cosmos SDK', 'Governance'] },
      { num: '02', title: 'Audits', body: 'Security review before mainnet.', tags: ['Security'] },
    ],
  },
};
<Services t={t} />
```
