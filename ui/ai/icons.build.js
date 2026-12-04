/**
 * icons.build.js — the EU AI icons as CSS masks.
 * Reads the Commission's originals in /assets/ai (untouched) and writes ui/ai/icons/*.svg:
 * shape and letters as ONE evenodd path, so a CSS mask paints the disc with the letters
 * knocked out. `--check` fails when an output is stale.
 * Docs: readme.md § Icons
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, '../../assets/ai');
/* crop = the disc's own bounding box (SVGGraphicsElement.getBBox() on the cls-1 path): the
   original pads it inside the viewBox — the disc fills 64% of its canvas — which a mask would draw
   as dead space. Re-measure if the Commission ever reissues the file. One icon since 2.0: the
   GENERATED / MODIFIED words are live text. */
const ICONS = {
	'ai.svg': ['LABEL_AI_black.svg', '89.28 100.72 365.49 365.49']
};

const derive = (svg, name, viewBox) => {
	const paths = [...svg.matchAll(/<path class="(cls-[12])" d="([^"]+)"\s*\/>/g)];
	const shape = paths.filter(([, cls]) => cls === 'cls-1');
	const letters = paths.filter(([, cls]) => cls === 'cls-2');
	if (!viewBox || shape.length !== 1 || !letters.length) throw new Error(`${name}: expected one cls-1 shape and cls-2 letters`);
	/* one evenodd path: the letters nest inside the disc, so they cut out — no internal <mask>, which WebKit rasterises at 1x */
	const d = [shape[0][2], ...letters.map(([, , d]) => d)].join('');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><path fill-rule="evenodd" d="${d}"/></svg>\n`;
};

const check = process.argv.includes('--check');
let stale = 0;
for (const [out, [original, crop]] of Object.entries(ICONS)) {
	const svg = derive(readFileSync(join(source, original), 'utf8'), original, crop);
	const target = join(here, 'icons', out);
	if (check) {
		let current = '';
		try { current = readFileSync(target, 'utf8'); } catch {}
		if (current !== svg) { console.error(`stale: ui/ai/icons/${out} — run node ui/ai/icons.build.js`); stale++; }
	} else {
		writeFileSync(target, svg);
		console.log(`ui/ai/icons/${out}  ${svg.length} bytes  ← assets/ai/${original}`);
	}
}
if (stale) process.exit(1);
