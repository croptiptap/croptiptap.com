---
category: Atoms
keywords: [number, stat, counter, scramble, cipher, reveal, animation]
---

Cipher-reveal number for stats. Each character slot cycles through noise glyphs (`░▒▓█/\—·#*0-9`) at 55ms and locks into the real character left-to-right, starting when the element scrolls into view (`IntersectionObserver`, 30% threshold). Runs once. Under `prefers-reduced-motion: reduce` it renders the final value immediately.

Renders `<span class="scramble" aria-label={value}>` with one `.scramble-slot` per character (tabular figures, fixed slot width) so the layout doesn't jitter while scrambling. Use it inside `.stat .num` for the site's stat look; `value` is typically short (`"20+"`, `"6"`, `"2"`).

## Examples

```jsx
import { ScrambleNum } from 'croptiptap';

<div className="stat-grid">
  <div className="stat">
    <div className="num"><ScrambleNum value="20+" /></div>
    <div className="lbl">Years engineering</div>
  </div>
  <div className="stat">
    <div className="num"><ScrambleNum value={2} /></div>
    <div className="lbl">Mainnets launched</div>
  </div>
</div>
```
