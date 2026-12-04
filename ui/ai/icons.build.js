/**
 * icons.build.js — the EU AI icons as CSS masks.
 * Reads the Commission's originals in /assets/ai (untouched) and writes ui/ai/icons/*.svg:
 * an opaque square with the letters knocked out, padded around the disc. ui-ai.css draws the
 * circle with border-radius and sizes the mask past the box, so no mask edge touches the circle. `--check` fails when an
 * output is stale.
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

/* padding around the disc, as a share of its width — ui-ai.css sets mask-size to 100% × (1 + 2 × PAD) */
const PAD = 0.1;

const derive = (svg, name, viewBox) => {
	const paths = [...svg.matchAll(/<path class="(cls-[12])" d="([^"]+)"\s*\/>/g)];
	const shape = paths.filter(([, cls]) => cls === 'cls-1');
	const letters = paths.filter(([, cls]) => cls === 'cls-2');
	if (!viewBox || shape.length !== 1 || !letters.length) throw new Error(`${name}: expected one cls-1 shape and cls-2 letters`);
	/* the box minus the letters, one evenodd path, padded PAD of the disc on every side — the circle itself is
	   border-radius in ui-ai.css, and the mask is drawn bigger than the box (mask-size), so no mask edge lies
	   on the circle. Safari flattens the right/bottom of a mask image that ends exactly at a fractional-size
	   box. No internal <mask> either: WebKit rasterises it at 1x */
	const [x, y, w, h] = viewBox.split(' ').map(Number);
	const p = w * PAD, r = (n) => +n.toFixed(2);
	const [x0, y0, x1, y1] = [r(x - p), r(y - p), r(x + w + p), r(y + h + p)];
	const d = [`M${x0},${y0}H${x1}V${y1}H${x0}Z`, ...letters.map(([, , d]) => d)].join('');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${r(x1 - x0)} ${r(y1 - y0)}"><path fill-rule="evenodd" d="${d}"/></svg>\n`;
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
