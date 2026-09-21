---
category: Sections
keywords: [contact, form, inquiry, email, map, sherbrooke, footer]
---

"Contact" — `<section class="contact" id="contact">` (120px top padding, separated by a top `--line` border) laid out as a two-column `.contact-inner`: on the left the mono index, an `<h2>` with accented `<em>`, a `.lede`, and the `.contact-form` (Name / Email side by side, Company / Budget `<select>` side by side, Project scope `<textarea>`, then a `btn btn-primary` submit); on the right `.contact-side` blocks (mono key + heading, e.g. the direct email as a `mailto:` link and the studio location) and an SVG wireframe map of Sherbrooke with a radar ping.

The form posts to web3forms (the site's production endpoint, key baked in) and swaps the button label through `t.contact.fields.{send,sending,sent,error}`. In a design it is safe to render — nothing is sent until a user submits — but you cannot redirect where it posts.

Props: `t` — a `Copy` object; reads `t.contact.{idx,title,titleEm,sub,fields,budgets[],side[]}`.

Content is wrapped in `.reveal` — call `useReveal()` at your page root.

## Examples

```jsx
import { Contact, COPY, useReveal } from 'croptiptap';

function Page() {
  useReveal();
  return <Contact t={COPY.en} />;
}

<Contact t={COPY.fr} />
```
