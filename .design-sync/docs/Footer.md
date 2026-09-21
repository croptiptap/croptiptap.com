---
category: Sections
keywords: [footer, rights, copyright, logo]
---

Site footer — `<footer class="container footer">`: the `<Logo className="footer-logo" />` on the left and the mono, uppercase rights line (`t.footer.rights`) on the right, separated from the content above by a top border. Stacks vertically under 720px.

Props: `t` — a `Copy` object; reads `t.footer.rights`.

Not wrapped in `.reveal`; renders visible on its own.

## Examples

```jsx
import { Footer, COPY } from 'croptiptap';

<Footer t={COPY.en} />

<Footer t={{ ...COPY.en, footer: { rights: '© 2026 Acme Labs — Built in Montréal' } }} />
```
