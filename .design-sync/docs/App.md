---
category: Page
keywords: [app, page, landing, site, nav, language, full page]
---

The complete croptiptap.com landing page, as shipped: a sticky blurred `.nav` (logo, section links, EN/FR `.lang-toggle`, `.nav-cta`, burger + `.nav-drawer` under 860px) followed by `<Hero/>`, `<Services/>`, `<Work/>`, `<Studio/>`, `<Partners/>`, `<Contact/>` and `<Footer/>`, all fed from `COPY[language]`.

Takes no props. State it manages itself:

- language — from `window.__TWEAKS.language` if set, else `'en'`; the toggle persists to `localStorage['croptiptap.lang']` and sets `<html lang>`.
- accent — `window.__TWEAKS.accent` (a color) is written to `--ice` on `<html>`.
- aurora — `window.__TWEAKS.aurora` toggles the hero blobs.
- reveal-on-scroll — calls `useReveal()` itself, so nothing else is needed.

Use it when you want the whole site as a starting point; compose the sections directly when you need a different page. It expects to be the only thing on the page (100vw sections, `#top` anchor, body scroll lock while the drawer is open).

## Examples

```jsx
import { App } from 'croptiptap';

<App />

// Pre-set language / accent / aurora before mounting
window.__TWEAKS = { language: 'fr', accent: '#1fd1ff', aurora: true };
<App />
```
