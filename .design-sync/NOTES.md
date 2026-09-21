# design-sync notes — croptiptap.com

Repo-specific facts a re-sync needs. Config lives in `config.json`; this file is
for everything that doesn't map to a `cfg.*` field.

## Shape of the repo (why there is an adapter)

- croptiptap.com is a website, not a package: `src/*.jsx` are script-tag-style
  globals (no ESM exports), `build.mjs` concatenates them into an IIFE that
  mounts `<App/>` and aliases React → Preact.
- `.design-sync/entry/build.mjs` (= `cfg.buildCmd`) emits `dist-ds/` (gitignored):
  ESM `index.js` with React external, hand-written `index.d.ts`, unminified
  `styles.css` + latin-only fonts (same subset rule as `build.mjs`), and a
  `package.json` (name `croptiptap`) so the converter finds the package root.
  Three deliberate deltas from the site build: the mount line is stripped, React
  stays external, and `assets/logo.png` is inlined as a data URL for `<Logo/>`.
  The adapter throws if the mount line / logo src / an export name it expects
  disappears from `src/` — update its `MOUNT_RX` / `LOGO_RX` / `EXPORTS`.
- `Tweaks` (the edit-mode host panel) is bundled (App uses it) but NOT exported
  on purpose — user decision, it's not part of the design language.
- `useReveal()` was extracted from `App`'s inline effect into `src/atoms.jsx`
  during the first sync (user-approved refactor, identical behaviour) so the DS
  can ship the site's own reveal mechanism. The `.reveal { opacity: 0 }` →
  `.in` pattern is the DS's one "provider-like" gotcha; conventions.md rule 1.

## Re-sync quickstart

```sh
SKILL=<design-sync skill base dir>   # printed at the top of /design-sync
mkdir -p .ds-sync && cp -r "$SKILL"/package-build.mjs "$SKILL"/package-validate.mjs "$SKILL"/package-capture.mjs "$SKILL"/resync.mjs "$SKILL"/lib "$SKILL"/storybook .ds-sync/
echo '{"name":"ds-sync-deps","private":true}' > .ds-sync/package.json
(cd .ds-sync && npm i esbuild ts-morph @types/react playwright react@18.3.1 react-dom@18.3.1)
npm ci && node .design-sync/entry/build.mjs
# fetch the project's _ds_sync.json -> .design-sync/.cache/remote-sync.json, then:
DS_CHROMIUM_PATH=/usr/sbin/chromium node .ds-sync/resync.mjs --config .design-sync/config.json \
  --node-modules ./.ds-sync/node_modules --entry ./dist-ds/index.js --out ./ds-bundle \
  --remote .design-sync/.cache/remote-sync.json
```

## Converter invocation

- `--node-modules ./.ds-sync/node_modules` (NOT the repo's): the repo only has
  Preact; `react@18.3.1` + `react-dom@18.3.1` are installed into `.ds-sync/`
  (same React the site's dev-mode `index.html` loads from unpkg) so
  `vendorReact` can vendor `_vendor/react.js`. On a fresh clone:
  `(cd .ds-sync && npm i esbuild ts-morph @types/react playwright react@18.3.1 react-dom@18.3.1)`.
- `--entry ./dist-ds/index.js`, `--out ./ds-bundle`.
- Render check / capture: no Playwright browser download — system Chromium via
  `DS_CHROMIUM_PATH=/usr/sbin/chromium` (Arch package). Works with
  playwright-core 1.63 + Chromium 153.
- `[DTS_REACT] @types/react not found` prints every build: dts.mjs looks for
  `@types/react` next to the package (`dist-ds/../node_modules`), not under
  `--node-modules`. Harmless here — every `<Name>Props` is an explicit
  interface (no React utility types), and the section contracts come from
  `cfg.dtsPropsFor` anyway. Ignore.
- `cfg.dtsPropsFor` carries every section's props (self-contained `t` slice):
  the extractor prints in-package named types by name (`t: Copy`) without
  inlining them, which would leave `Copy` undeclared in the emitted `.d.ts`.
  `entry/index.d.ts` stays the full typing; keep the two in sync when a
  section starts reading a new copy key.
- Groups come from `.design-sync/docs/<Name>.md` frontmatter `category`
  (Atoms / Sections / Page). Doc bodies replace the synthesized `## Examples`,
  so each doc carries its own examples.

## Previews

- `.design-sync/preview-helpers.tsx` exports `<Static>`: forces `.reveal`
  visible for the card capture (scroll-triggered reveal never fires for
  below-fold content in a static capture). Used by Services/Work/Studio/
  Partners/Contact/App previews. Hero and Footer have no `.reveal` gating.
- `App` previews set `window.__TWEAKS` before rendering (language/aurora).

## Known render warns

- None outstanding. (`[RENDER_BLANK] Stripes` fired only on the floor card
  before its preview was authored.)

## Re-sync risks

- **ScrambleNum captures are non-deterministic**: the cipher animation runs
  ~260–650 ms after mount and capture waits only for networkidle + fonts, so
  ScrambleNum / Studio sheets show partially scrambled digits (e.g. `207` for
  `20+`). That is the component's real first half-second, not a defect —
  grade on layout/typography, don't chase pixel differences.
- `Hero`/`Mountains` aurora blobs animate (drift/shimmer keyframes) — pixels
  differ run to run; layout is stable.
- `Contact` posts to the site's production web3forms endpoint on submit (key
  baked into `src/sections.jsx`). Static renders never submit.
- `entry/index.d.ts`, `cfg.dtsPropsFor` and `docs/*.md` are hand-maintained
  mirrors of `src/*.jsx` — a new prop, a new copy key, or a renamed class
  needs all three touched. The adapter's EXPORTS check catches removed
  components; nothing catches a changed prop shape.
- conventions.md enumerates class names and token values from `styles.css`
  (light-theme `body` values). A palette or class rename in `styles.css`
  silently invalidates it — re-run the header validation on every sync.
- Toolchain assumed: node 24, esbuild 0.25 (repo lock), system Chromium.
