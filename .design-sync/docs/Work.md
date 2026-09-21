---
category: Sections
keywords: [work, timeline, milestones, history, portfolio, years]
---

"Selected work" — `<section class="section" id="work">`: a `.section-head` over a vertical `.timeline`. Entries are grouped by year (`.tl-group`, newest first) with a `.tl-year` label on the left and `.tl-entry` rows (node dot, `.tl-tag` project label, `.tl-title`, `.tl-desc`) on the right. The timeline is capped with `<first year> · NOW` at the top and `<last year> · START` at the bottom, both derived from `t.work.items`.

Props: `t` — a `Copy` object; reads `t.work.{idx,title,lede,items[]}` where each item is `{ year, entries: [{ tag, title, desc }] }`. Order items newest→oldest so the caps read correctly. Groups with more than one entry get `.multi` (a continuous rail).

Content is wrapped in `.reveal` — call `useReveal()` at your page root.

## Examples

```jsx
import { Work, COPY, useReveal } from 'croptiptap';

function Page() {
  useReveal();
  return <Work t={COPY.en} />;
}

// Own milestones
const t = {
  ...COPY.en,
  work: {
    ...COPY.en.work,
    items: [
      { year: '2026', entries: [{ tag: 'Acme Chain', title: 'Mainnet launch', desc: 'Genesis, validators, first block.' }] },
      { year: '2025', entries: [
        { tag: 'Acme Chain', title: 'Public testnet', desc: 'PoA testnet with a curated validator set.' },
        { tag: 'Acme Chain', title: 'Wallet', desc: 'Browser wallet: accounts, signing, transfers.' },
      ]},
    ],
  },
};
<Work t={t} />
```
