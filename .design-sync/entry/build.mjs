// design-sync adapter: emit the site's components as a library entry.
//
// croptiptap.com is a website, not a package - build.mjs concatenates src/*.jsx
// (script-tag globals, no ESM exports) into an IIFE that mounts <App/> and
// aliases React to Preact. The design-sync converter needs a package: an ESM
// entry with named exports, React as an external, a .d.ts tree, and a built
// stylesheet. This script produces exactly that under dist-ds/ from the same
// sources and the same esbuild, with three deliberate deltas from build.mjs:
//   1. no mount - the `ReactDOM.createRoot(...).render(<App/>)` line is dropped
//   2. React stays external (the design runtime supplies window.React)
//   3. assets/logo.png is inlined as a data URL so <Logo/> renders in designs
//      that don't serve the site's assets/ dir
// Everything else (source order, font subsets, stylesheet) mirrors build.mjs.
//
// Run: node .design-sync/entry/build.mjs   (cfg.buildCmd in .design-sync/config.json)

import { build } from 'esbuild';
import { readFile, writeFile, mkdir, rm, readdir, cp } from 'node:fs/promises';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const OUT = join(ROOT, 'dist-ds');

// Keep in sync with SRC_FILES / KEEP_SUBSETS / KNOWN_SUBSETS in build.mjs.
const SRC_FILES = [
  'src/copy.jsx',
  'src/atoms.jsx',
  'src/hero.jsx',
  'src/sections.jsx',
  'src/tweaks.jsx',
  'src/app.jsx',
];
const KEEP_SUBSETS = new Set(['latin']);
const KNOWN_SUBSETS = ['latin-ext', 'latin', 'cyrillic-ext', 'cyrillic', 'greek-ext', 'greek', 'vietnamese'];
const subsetOf = (filename) => KNOWN_SUBSETS.find((s) => filename.includes(`-${s}-wght-`)) ?? null;

// Public surface of the design system. Tweaks (the edit-mode host panel) stays
// internal to App on purpose - it's not part of the site's design language.
const EXPORTS = [
  'COPY', 'useReveal',
  'Logo', 'Mountains', 'Stripes', 'ScrambleNum',
  'Hero', 'Services', 'Work', 'Studio', 'Partners', 'Contact', 'Footer',
  'App',
];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// --- JS: ESM entry, React external ------------------------------------------

let source = (await Promise.all(SRC_FILES.map((f) => readFile(join(ROOT, f), 'utf8')))).join('\n');

// 1. drop the site's mount line - a library must not render on import
const MOUNT_RX = /^ReactDOM\.createRoot\(document\.getElementById\('root'\)\)\.render\(<App \/>\);\s*$/m;
if (!MOUNT_RX.test(source)) throw new Error('build-entry: mount line not found in src/app.jsx - update MOUNT_RX');
source = source.replace(MOUNT_RX, '');

// 3. inline the logo (esbuild dataurl loader on the import below)
const LOGO_RX = /src="assets\/logo\.png"/;
if (!LOGO_RX.test(source)) throw new Error('build-entry: <Logo> src not found in src/atoms.jsx - update LOGO_RX');
source = source.replace(LOGO_RX, 'src={__DS_LOGO}');

for (const name of EXPORTS) {
  if (!new RegExp(`\\b(?:const|function)\\s+${name}\\b`).test(source)) {
    throw new Error(`build-entry: export "${name}" is not declared in src/ - update EXPORTS`);
  }
}

const entry = `
import * as React from 'react';
import __DS_LOGO from ${JSON.stringify(join(ROOT, 'assets', 'logo.png'))};
${source}
export { ${EXPORTS.join(', ')} };
`;

await build({
  stdin: { contents: entry, loader: 'jsx', resolveDir: ROOT, sourcefile: 'index.jsx' },
  outfile: join(OUT, 'index.js'),
  bundle: true,
  format: 'esm',
  target: ['es2020'],
  jsx: 'transform',
  external: ['react', 'react-dom', 'react-dom/client'],
  loader: { '.png': 'dataurl' },
  minify: false,
  legalComments: 'none',
});

// --- CSS + fonts: same pipeline as build.mjs, unminified, stable names --------

await build({
  entryPoints: [join(ROOT, 'styles.css')],
  outdir: OUT,
  bundle: true,
  minify: false,
  entryNames: 'styles',
  assetNames: 'fonts/[name]',
  loader: { '.woff2': 'file', '.woff': 'file' },
});

const cssPath = join(OUT, 'styles.css');
let css = await readFile(cssPath, 'utf8');
css = css.replace(/@font-face\s*\{[^}]*\}\s*/g, (block) => {
  const urlMatch = block.match(/url\(["']?([^"')]+)["']?\)/);
  if (!urlMatch) return block;
  return KEEP_SUBSETS.has(subsetOf(basename(urlMatch[1]))) ? block : '';
});
await writeFile(cssPath, css);

const fontsDir = join(OUT, 'fonts');
for (const f of await readdir(fontsDir)) {
  if (!KEEP_SUBSETS.has(subsetOf(f))) await rm(join(fontsDir, f));
}

// --- package.json + types ----------------------------------------------------

const rootPkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
await writeFile(
  join(OUT, 'package.json'),
  JSON.stringify(
    {
      name: 'croptiptap',
      version: rootPkg.version ?? '0.0.0',
      private: true,
      type: 'module',
      module: 'index.js',
      types: 'index.d.ts',
      style: 'styles.css',
      peerDependencies: { react: '>=18', 'react-dom': '>=18' },
    },
    null,
    2,
  ) + '\n',
);
await cp(join(HERE, 'index.d.ts'), join(OUT, 'index.d.ts'));

const fonts = await readdir(fontsDir);
console.log(`Built → dist-ds/ (index.js, index.d.ts, styles.css, ${fonts.length} font files; exports: ${EXPORTS.join(', ')})`);
