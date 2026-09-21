---
category: Sections
keywords: [studio, about, stats, numbers, team, practice]
---

"Studio" / about — `<section class="section" id="studio">` with a two-column `.about` grid: on the left the mono index, an `<h2>` whose trailing `<em>` is accented (`t.studio.title` + `t.studio.titleEm`) and a body paragraph; on the right a `.stat-grid` (2×2) of `.stat` tiles, each a `<ScrambleNum/>` value over a mono `.lbl` label.

Props: `t` — a `Copy` object; reads `t.studio.{idx,title,titleEm,body,stats[]}` where each stat is `{ n, l }`. Keep `n` short (`"20+"`, `"6"`) — the scramble animation runs per character.

Content is wrapped in `.reveal` — call `useReveal()` at your page root.

## Examples

```jsx
import { Studio, COPY, useReveal } from 'croptiptap';

function Page() {
  useReveal();
  return <Studio t={COPY.en} />;
}

// Different stats
const t = { ...COPY.en, studio: { ...COPY.en.studio, stats: [
  { n: '12', l: 'Chains launched' },
  { n: '40+', l: 'Audits' },
  { n: '3', l: 'Continents' },
  { n: '1', l: 'Mission' },
]}};
<Studio t={t} />
```
