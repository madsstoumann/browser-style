/* Regenerates the tokens artifacts (data/tokens.data.js + tokens.md) from data/tokens.json,
 * lints the manifest against the CSS, then bundles + minifies each JS entry to <name>.min.js, bundles the CSS to dist/,
 * (shared.js inlined), renders the editor icons to dist/icons/ and prints a size table (source = bundled, unminified).
 * Exits nonzero if the tokens lint fails. Run: node build.js */

import { readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gzipSync, brotliCompressSync, constants } from 'node:zlib';
import { buildTokens } from './tokens.build.js';
import { buildAssets } from './assets.build.js';
import { build as buildIcons } from './icons.build.js';
import { bundleCss, reportCss } from '../../scripts/css-bundle.js';

const ENTRIES = ['index.js', 'carousel.js', 'hover.js', 'video.js', 'lightbox.js', 'countdown.js'];
/* Neither ui/base nor ui/save has a build of its own, and this is the only script in the
   repo that runs esbuild, so both borrow it. attr-fallback is loaded blocking="render" on
   every demo page — unminified it was the whole of Lighthouse's "Minify JavaScript";
   save.js is the <ui-save> toggle the demos load. Docs: ../base/polyfills/readme.md,
   ../save/readme.md § Toggling */
const FOREIGN_ENTRIES = [
	['../base/polyfills/attr-fallback.js', '../base/polyfills/attr-fallback.min.js'],
	/* IIFE twin, for INLINING into <head>. The source ends in `export {…}`, which an
	   inline classic <script> cannot carry — and it has to be a classic script, because
	   an inline `type="module"` is DEFERRED by spec and would run after first paint,
	   reintroducing the exact bug blocking="render" exists to prevent.
	   Consumed by scripts/inline-polyfill.js. Docs: ../base/polyfills/readme.md */
	['../base/polyfills/attr-fallback.js', '../base/polyfills/attr-fallback.iife.min.js', 'iife'],
	['../save/save.js', '../save/save.min.js']
];
const dir = new URL('.', import.meta.url).pathname;

const esbuild = (args) => execFileSync('npx', ['--yes', 'esbuild', ...args], { cwd: dir, stdio: ['ignore', 'pipe', 'inherit'] });

const kb = (n) => (n / 1024).toFixed(1).padStart(6) + ' kB';
const brotli = (buf) => brotliCompressSync(buf, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;

/* the asset manifest gates the srcset ladder, so a stale one silently reintroduces
   upscaled candidates — report the count here and fail loudly in CI via --check */
const { sizes: assetSizes, skipped: assetSkipped } = buildAssets();
console.log(`assets manifest: ${Object.keys(assetSizes).length} images${assetSkipped.length ? `, ${assetSkipped.length} without a raster header` : ''}\n`);

/* tokens first: the lint imports the freshly written data/tokens.data.js */
const { manifest } = buildTokens();
for (const [attr, group] of Object.entries(manifest.attributes))
	console.log(`${(attr + '=').padEnd(16)}${String(Object.keys(group.tokens).length).padStart(4)} stems${String(Object.keys(group.bareFlags).length).padStart(4)} bare flags`);
const { lintTokens } = await import('./tokens.lint.js');
const lintErrors = lintTokens();
for (const error of lintErrors) console.error('  ' + error);
console.log(lintErrors.length ? `tokens lint: ${lintErrors.length} error(s)\n` : 'tokens lint: ok\n');

/* details manifest → editor schemas + card.schema.json + doc tables, then its lint
   (a CLI, spawned so its exit code gates the build without killing this process) */
execFileSync(process.execPath, [dir + 'details.build.js'], { stdio: 'inherit' });
execFileSync(process.execPath, [dir + 'details.lint.js'], { stdio: 'inherit' });

console.log(`${'file'.padEnd(16)}${'source'.padStart(9)}${'min'.padStart(9)}${'gzip'.padStart(9)}${'brotli'.padStart(9)}`);
for (const entry of ENTRIES) {
	const out = entry.replace('.js', '.min.js');
	const source = esbuild([entry, '--bundle', '--format=esm', '--log-level=warning']).length;
	esbuild([entry, '--bundle', '--minify', '--format=esm', `--outfile=${out}`, '--log-level=warning']);
	const min = readFileSync(dir + out);
	console.log(`${out.padEnd(16)}${kb(source)}${kb(min.length)}${kb(gzipSync(min, { level: 9 }).length)}${kb(brotli(min))}`);
}
for (const [entry, out, format = 'esm'] of FOREIGN_ENTRIES) {
	const source = esbuild([entry, '--bundle', `--format=${format}`, '--log-level=warning']).length;
	esbuild([entry, '--bundle', '--minify', `--format=${format}`, `--outfile=${out}`, '--log-level=warning']);
	const min = readFileSync(dir + out);
	console.log(`${out.split('/').pop().padEnd(16)}${kb(source)}${kb(min.length)}${kb(gzipSync(min, { level: 9 }).length)}${kb(brotli(min))}`);
}

console.log(`\nshared.js (source, inlined into carousel/video/index bundles): ${(statSync(dir + 'shared.js').size / 1024).toFixed(1)} kB`);

/* CSS bundle — collapses the index.css -> ui-card.css -> 7-sheet @import chain into
   one request. Peer-exclusive by construction; the helper throws if a cross-package
   @import ever sneaks back in. Sources stay shipped and export-mapped for cherry-picking. */
reportCss([['dist/card.css', bundleCss(dir, 'index.css', 'card')]]);

/* Editor icons: icons/*.json -> dist/icons/*.svg + demo/icons.html. Docs: docs/icons.md */
buildIcons();

if (lintErrors.length) process.exit(1);
