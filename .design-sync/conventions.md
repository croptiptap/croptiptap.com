# Croptiptap — how to build with this design system

This is the croptiptap.com marketing site as a component library: one bilingual
landing page split into full-width sections plus a few atoms. Everything is
plain React + one global stylesheet. There is no provider, no theme object and
no utility-class system — you style with the stylesheet's **class names** and
**CSS custom properties** below.

## Two rules that keep sections visible and filled

1. **Call `useReveal()` once at your page root.** `Services`, `Work`, `Studio`,
   `Partners` and `Contact` render their content inside `.reveal` elements,
   which are `opacity: 0` until the hook's IntersectionObserver adds `.in` as
   they scroll into view. Skip it and everything below the hero stays
   invisible. (`Hero` and `Footer` don't need it; `App` calls it itself.)
2. **Every section takes `t`** — one language's copy object. Pass
   `COPY.en` or `COPY.fr` (both on `window.Croptiptap.COPY`), or spread one and
   replace the slice you want (`{ ...COPY.en, services: { …your items } }`).
   Each `<Name>.d.ts` lists exactly the keys that section reads. `Hero` also
   takes `tweaks={{ aurora: true }}` (always an object).

```jsx
const { useReveal, COPY, Hero, Services, Work, Contact, Footer } = window.Croptiptap;

function Page() {
  useReveal();                       // rule 1
  const t = COPY.en;                 // rule 2
  return (
    <>
      <Hero t={t} tweaks={{ aurora: true }} />
      <Services t={t} />
      <Work t={t} />
      <Contact t={t} />
      <Footer t={t} />
    </>
  );
}
```

`App` is the whole shipped page (nav + all sections + EN/FR toggle) — use it
when you want the site as-is; compose sections for anything else.

## Styling idiom: the stylesheet's classes + `var(--*)` tokens

The light theme is in force: `body` sets a white background, Inter, near-black
text. Token names are dark-theme-native, so read them by role, not by name:

| Token | Role (light theme values) |
|---|---|
| `--ink` `--ink-2` `--ink-3` | backgrounds: page `#ffffff`, band `#f7f9fc`, card `#eef3f9` |
| `--snow` `--snow-2` | primary text `#0a1420`, secondary `#13223a` |
| `--frost` | secondary text (ledes, tags) `#2a3748` |
| `--fog` | muted text (labels, indexes) `#5a6b7e` |
| `--ice` `--ice-soft` | accent `#0088b8` / hover `#00a0d8` — buttons, `<em>`, stats |
| `--line` `--line-strong` | hairline borders (8% / 16% ink) |
| `--aurora-1` `--aurora-2` `--aurora-3` | hero blob colours |

To re-accent, set `--ice` and `--ice-soft` on `body` or a wrapping element,
not on `:root` (the `body` rule overrides `:root`).

Classes you compose your own layout glue from (all defined in `_ds_bundle.css`):

| Family | Classes |
|---|---|
| Layout | `container` (max 1360px, 40px gutters) · `section` (120px vertical padding) · `section-head` (240px mono index column + heading) · `section-idx` |
| Type | `display` (Space Grotesk 500, tight) · `mono` (JetBrains Mono 12px uppercase) · `eyebrow` (mono accent with a leading dash) · `lede` (inside `section-head`) · `<em>` is accent + weight 300 only inside `.hero h1`, `.about h2`, `.contact h2` (elsewhere it's plain italic) |
| Buttons | `btn` (mono uppercase, hairline) · `btn btn-primary` (accent fill) · `nav-cta` |
| Pills | `tag` |
| Cards | `service-grid` > `service` (`service-glyph`, `service-num`, `service-tags`) · `stat-grid` > `stat` (`num`, `lbl`) · `partner-strip` > `partner` · `timeline` > `tl-group` / `tl-year` / `tl-entry` / `tl-tag` / `tl-title` / `tl-desc` |
| Forms | `contact-form` · `field-row` (2 columns) · `field` (mono label + underline input/select/textarea) |
| Decoration | `diag-stripe` · `grain` · `aurora-layer` with `blob a` / `blob b` / `blob c` · `frost` (blurred panel) · `reveal` / `reveal in` |

Fonts ship with the bundle: Inter Variable (body), Space Grotesk Variable
(display/headings), JetBrains Mono Variable (labels, buttons, indexes). Use
them through the classes above rather than by name.

## Where the truth lives

- `styles.css` → `@import`s `fonts/fonts.css` and `_ds_bundle.css`. **Read
  `_ds_bundle.css` before inventing a class** — it is the site's whole
  stylesheet (~1000 lines), including responsive breakpoints at 1100/860/720/620px.
- `components/<group>/<Name>/<Name>.prompt.md` — what each section renders and
  a usage example; `<Name>.d.ts` — the exact `t` slice it reads.

## An idiomatic custom section

```jsx
const { useReveal, COPY, Hero, Footer } = window.Croptiptap;

function Page() {
  useReveal();
  return (
    <>
      <Hero t={COPY.en} tweaks={{ aurora: true }} />
      <section className="section" id="pricing">
        <div className="container">
          <div className="section-head reveal">
            <div className="mono section-idx">06 / Pricing</div>
            <div>
              <h2>Two ways to <span style={{ color: 'var(--ice)', fontWeight: 300 }}>engage.</span></h2>
              <p className="lede">Retainer for ongoing work, fixed scope for a launch.</p>
            </div>
          </div>
          <div className="stat-grid reveal">
            <div className="stat"><div className="num">$25k</div><div className="lbl">Fixed scope, from</div></div>
            <div className="stat"><div className="num">Monthly</div><div className="lbl">Retainer</div></div>
          </div>
          <p style={{ marginTop: 32 }}>
            <a className="btn btn-primary" href="#contact">Start a project</a>{' '}
            <span className="tag">Senior only</span>
          </p>
        </div>
      </section>
      <Footer t={COPY.en} />
    </>
  );
}
```
