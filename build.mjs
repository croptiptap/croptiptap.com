import { build } from 'esbuild';
import { readFile, writeFile, mkdir, cp, rm, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync, brotliCompressSync, constants as zlibConstants } from 'node:zlib';
import { dirname, join, basename, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const SKIP_COMPRESS = process.argv.includes('--no-compress');
const WITH_SOURCEMAP = process.argv.includes('--sourcemap');

// Font subsets kept in the final bundle. Latin already covers EN + FR
// (all French accents live in U+0000-00FF plus œŒ at U+0152-0153, which
// fontsource includes in the latin subset). Add 'latin-ext' if you need
// Czech/Polish/Turkish/etc.
const KEEP_SUBSETS = new Set(['latin']);

// fontsource file naming: {family}-{subset}-wght-{style}-{hash}.woff2.
// Order matters: check the longer "-ext" variants first so the shorter
// names don't substring-match them (e.g. latin-ext → latin).
const KNOWN_SUBSETS = [
  'latin-ext', 'latin',
  'cyrillic-ext', 'cyrillic',
  'greek-ext', 'greek',
  'vietnamese',
];
const subsetOf = (filename) =>
  KNOWN_SUBSETS.find((s) => filename.includes(`-${s}-wght-`)) ?? null;

const SRC_FILES = [
  'src/copy.jsx',
  'src/atoms.jsx',
  'src/hero.jsx',
  'src/sections.jsx',
  'src/tweaks.jsx',
  'src/app.jsx',
];

const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 8);
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
const td = new TextDecoder();

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });

// --- JS bundle ---------------------------------------------------------------

const concatenated = (
  await Promise.all(SRC_FILES.map((f) => readFile(join(ROOT, f), 'utf8')))
).join('\n');

const entry = `
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
${concatenated}
`;

const jsResult = await build({
  stdin: { contents: entry, loader: 'jsx', resolveDir: ROOT, sourcefile: 'app.jsx' },
  outfile: join(DIST, 'app.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2019'],
  jsx: 'transform',
  alias: {
    'react': 'preact/compat',
    'react-dom': 'preact/compat',
    'react-dom/client': 'preact/compat/client',
  },
  define: { 'process.env.NODE_ENV': '"production"' },
  drop: ['console', 'debugger'],
  legalComments: 'none',
  sourcemap: WITH_SOURCEMAP,
  write: false,
});

const jsFile = jsResult.outputFiles.find((f) => !f.path.endsWith('.map'));
const jsHash = hash(jsFile.contents);
const jsName = `app.${jsHash}.js`;

let jsText = td.decode(jsFile.contents);
if (WITH_SOURCEMAP) {
  jsText = jsText.replace(/\/\/# sourceMappingURL=\S+/m, `//# sourceMappingURL=${jsName}.map`);
  const jsMapFile = jsResult.outputFiles.find((f) => f.path.endsWith('.map'));
  await writeFile(join(DIST, `${jsName}.map`), jsMapFile.contents);
}
await writeFile(join(DIST, jsName), jsText);

// --- CSS + fonts (via esbuild asset pipeline) --------------------------------

const cssResult = await build({
  entryPoints: [join(ROOT, 'styles.css')],
  outdir: DIST,
  bundle: true,
  minify: true,
  entryNames: 'styles.[hash]',
  assetNames: 'fonts/[name]-[hash]',
  loader: { '.woff2': 'file', '.woff': 'file' },
  sourcemap: WITH_SOURCEMAP,
  metafile: true,
});

const cssOutputPath = Object.keys(cssResult.metafile.outputs).find(
  (p) => p.endsWith('.css') && cssResult.metafile.outputs[p].entryPoint,
);
const origCssPath = join(ROOT, cssOutputPath);

// Strip @font-face blocks whose url() points at a subset we're not keeping.
let cssText = await readFile(origCssPath, 'utf8');
cssText = cssText.replace(/@font-face\{[^}]+\}/g, (block) => {
  const urlMatch = block.match(/url\(["']?([^"')]+)["']?\)/);
  if (!urlMatch) return block;
  const filename = basename(urlMatch[1]);
  return KEEP_SUBSETS.has(subsetOf(filename)) ? block : '';
});

// Content changed → re-hash and rename so the filename hash matches.
await rm(origCssPath);
const cssHash = hash(Buffer.from(cssText, 'utf8'));
const cssName = `styles.${cssHash}.css`;
await writeFile(join(DIST, cssName), cssText);

// Delete woff2 files for subsets we don't keep.
const fontsDir = join(DIST, 'fonts');
for (const f of await readdir(fontsDir)) {
  if (!KEEP_SUBSETS.has(subsetOf(f))) {
    await rm(join(fontsDir, f));
  }
}

// --- Static assets -----------------------------------------------------------

await cp(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });

// Root-level static files that must be served from the web root.
const ROOT_FILES = ['robots.txt', 'sitemap.xml', 'llms.txt', 'favicon.svg'];
await Promise.all(
  ROOT_FILES.map((f) => cp(join(ROOT, f), join(DIST, f))),
);
await cp(join(ROOT, '.well-known'), join(DIST, '.well-known'), { recursive: true });

// --- HTML --------------------------------------------------------------------

let html = await readFile(join(ROOT, 'index.html'), 'utf8');
html = html
  .replace(/href="styles\.css[^"]*"/, `href="${cssName}"`)
  .replace(/<script[^>]*src="https:\/\/unpkg\.com\/[^"]*"[^>]*><\/script>\s*/g, '')
  .replace(/<script[^>]*type="text\/babel"[^>]*><\/script>\s*/g, '')
  .replace('</head>', `<link rel="preload" as="script" href="${jsName}">\n</head>`)
  .replace('</body>', `<script src="${jsName}" defer></script>\n</body>`);
await writeFile(join(DIST, 'index.html'), html);

// --- Pre-compression (gzip + brotli) -----------------------------------------

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.map', '.svg', '.json', '.txt', '.xml']);

const walk = async (dir) => {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
};

const rows = [];
let totalRaw = 0, totalGz = 0, totalBr = 0;

for (const file of await walk(DIST)) {
  const ext = extname(file);
  if (!COMPRESSIBLE.has(ext)) continue;
  const raw = await readFile(file);
  const row = { path: relative(DIST, file), raw: raw.length };
  totalRaw += raw.length;

  if (!SKIP_COMPRESS) {
    const gz = gzipSync(raw, { level: 9 });
    const br = brotliCompressSync(raw, {
      params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 11 },
    });
    await writeFile(`${file}.gz`, gz);
    await writeFile(`${file}.br`, br);
    row.gz = gz.length;
    row.br = br.length;
    totalGz += gz.length;
    totalBr += br.length;
  }
  rows.push(row);
}

rows.sort((a, b) => b.raw - a.raw);
const flags = [
  SKIP_COMPRESS ? 'no sidecars' : null,
  WITH_SOURCEMAP ? 'with sourcemaps' : null,
].filter(Boolean).join(', ');
console.log(`Built → dist/${flags ? ` (${flags})` : ''}`);
const fmtExtras = (r) =>
  SKIP_COMPRESS ? '' : `   gz ${kb(r.gz).padStart(8)}   br ${kb(r.br).padStart(8)}`;
for (const r of rows) {
  console.log(`  ${r.path.padEnd(40)}  ${kb(r.raw).padStart(9)}${fmtExtras(r)}`);
}
console.log(
  `  ${'TOTAL'.padEnd(40)}  ${kb(totalRaw).padStart(9)}${fmtExtras({ gz: totalGz, br: totalBr })}`,
);
