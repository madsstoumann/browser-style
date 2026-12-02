/**
 * Card icons — renders icons/*.json to dist/icons/<token>.svg and demo/icons.html.
 * Same 100×100 style as the layout icons. Docs: docs/icons.md
 * Run: node ui/card/icons.build.js (from the repo root) or npm run build:icons (in ui/card)
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(DIR, 'icons')
const OUT = path.join(DIR, 'dist', 'icons')
const PAGE = path.join(DIR, 'demo', 'icons.html')

const FILL = { mid: '#999', light: '#CCC', white: '#fff' }
const TONE = 0.78
const REACH = 0.8

const n = v => Math.round(v * 100) / 100
const paint = s => (s.class ? ` class="${s.class}" fill="${FILL[s.class] ?? 'currentColor'}"` : '') + (s.opacity !== undefined ? ` opacity="${s.opacity}"` : '')
const rect = (x, y, w, h, rx, extra = '') => `<rect rx="${rx}" width="${n(w)}" height="${n(h)}" x="${n(x)}" y="${n(y)}"${extra} />`

/* file name for a token: `/` cannot sit in a file name, so asr(16/9) → asr(16:9).svg */
export const fileName = id => `${id.replaceAll('/', ':')}.svg`
const slug = id => 'ci-' + id.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')

function textBlock(s) {
	const off = b => s.align === 'center' ? (s.w - b) / 2 : s.align === 'end' ? s.w - b : 0
	const head = s.w * 0.85, short = s.w * 0.6
	return [
		rect(s.x + off(head), s.y, head, 8, 2, paint(s)),
		rect(s.x + off(s.w), s.y + 14, s.w, 5, 2, paint(s)),
		rect(s.x + off(short), s.y + 22, short, 5, 2, paint(s))
	]
}

function fade(s, id) {
	const a = s.strength ?? TONE, reach = s.reach ?? REACH
	const px = { s: 0, c: 0.5, e: 1 }, py = { t: 0, c: 0.5, b: 1 }
	const cc = s.pos === 'cc'
	const x1 = cc ? 0.5 : px[s.pos[1]], y1 = cc ? 0 : py[s.pos[0]]
	const x2 = cc ? 0.5 : 1 - x1, y2 = cc ? 1 : 1 - y1
	const end = Math.min(reach, 1), endOpacity = reach > 1 ? a * 0.35 : 0
	const stops = cc
		? [[0, 0], [0.5, a], [1, 0]]
		: [[0, a], [n(end * 0.5), n(a * 0.7)], [end, n(endOpacity)]]
	return [
		`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, op]) => `<stop offset="${o}" stop-color="#111" stop-opacity="${op}" />`).join('')}</linearGradient>`,
		rect(0, 0, s.w, s.h, 4, ` fill="url(#${id})"`)
	]
}

export function renderIcon(icon, id = 'icon') {
	const base = slug(id)
	let clips = 0
	const shapes = icon.icon.flatMap(s => {
		switch (s.type) {
			case 'text': return textBlock(s)
			case 'fade': return fade(s, `${base}-fade`)
			case 'circle': return [`<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}"${paint(s)} />`]
			case 'polygon': return [`<polygon points="${s.points}"${paint(s)} />`]
			case 'path': return [s.stroke
				? `<path d="${s.d}" fill="none" stroke="currentColor" stroke-width="${s.stroke}" stroke-linecap="round" stroke-linejoin="round" />`
				: `<path d="${s.d}"${paint(s)} />`]
			case 'ellipse': {
				const clip = `${base}-clip${clips++ || ''}`
				const [x, y, w, h] = s.clip
				return [
					`<clipPath id="${clip}">${rect(x, y, w, h, 0)}</clipPath>`,
					`<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"${paint(s)} clip-path="url(#${clip})" />`
				]
			}
			case 'label': return [`<text x="${s.x}" y="${s.y}" text-anchor="middle" font-size="${s.size}" font-family="system-ui, sans-serif" font-weight="600" class="label" fill="#fff">${s.text}</text>`]
			default: return [rect(s.x, s.y, s.w, s.h, s.rx ?? 4, paint(s))]
		}
	})
	let body = shapes.map(line => `\n\t${line}`).join('')
	if (icon.box) {
		const [W, H] = icon.box, k = Math.min(100 / W, 100 / H)
		body = `\n\t<g transform="translate(${n((100 - W * k) / 2)} ${n((100 - H * k) / 2)}) scale(${Math.round(k * 10000) / 10000})">${body.replaceAll('\n\t', '\n\t\t')}\n\t</g>`
	}
	return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor">${body}\n</svg>\n`
}

export function loadSets(dir = SRC) {
	return fs.readdirSync(dir)
		.filter(f => f.endsWith('.json'))
		.map(f => ({ file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
		.sort((a, b) => a.order - b.order)
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const PRIORITY = { first: 'First', next: 'Next', later: 'Later' }

function renderPage(sets) {
	const total = sets.reduce((sum, s) => sum + s.icons.length, 0)
	const sections = sets.map(set => `
		<section>
			<h2>${esc(set.name)} <code>${esc(set.token)}</code> <span class="pri" data-pri="${set.priority}">${PRIORITY[set.priority]}</span></h2>
			<p>${esc(set.desc)}</p>
			<ul class="icons${set.grid ? ' grid' : ''}">${set.icons.map(icon => `
				<li><span class="well">${renderIcon(icon, icon.id).trim()}</span>${esc(icon.label)}<code>${esc(fileName(icon.id)).replace('(', '(<wbr>').replace(').svg', ')<wbr>.svg')}</code></li>`).join('')}
			</ul>
		</section>`).join('\n')
	return `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
	<title>Card Icons</title>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="text-scale" content="scale">
	<meta name="color-scheme" content="light dark">
	<meta name="description" content="Editor icons for the card system: layout, text position, legibility, media frame, furniture, interaction and carousel controls, generated from ui/card/icons/*.json.">
	<link rel="stylesheet" href="/ui/base/index.css">
	<style>
		section { margin-block: var(--spacing-xl); }
		h2 { align-items: center; display: flex; flex-wrap: wrap; font-size: 1.25rem; gap: 0.5ch; margin: 0 0 0.25rem; }
		h2 code { font-size: 0.875rem; font-weight: 400; }
		section > p { color: GrayText; font-size: 0.875rem; margin: 0 0 1rem; max-width: 70ch; }
		.pri { border: 1px solid; border-radius: 1em; font-size: 0.75rem; font-weight: 500; padding: 0 0.6em; }
		.pri[data-pri="first"] { background: #ff4f00; border-color: #ff4f00; color: #fff; }
		.icons { display: grid; gap: 1rem 0.75rem; grid-template-columns: repeat(auto-fill, 7rem); list-style: none; margin: 0; padding: 0; }
		.icons.grid { grid-template-columns: repeat(3, 7rem); }
		.icons li { align-content: start; display: grid; font-size: 0.875rem; gap: 0.25rem; justify-items: center; line-height: 1.3; text-align: center; }
		.icons code { color: GrayText; font-size: 0.75rem; overflow-wrap: anywhere; }
		.well { background: #fff; border: 1px solid #0002; border-radius: 0.5rem; color: #333; display: grid; padding: 0.5rem; place-items: center; }
		.well svg { height: 3.5rem; width: 3.5rem; }
	</style>
</head>
<body>
	<!-- GENERATED by ui/card/icons.build.js from ui/card/icons/*.json — do not edit -->
	<main>
		<p><a href="../">Card System Demos</a></p>
		<h1>Card Icons</h1>
		<p>${total} editor icons for picking card options in a CMS, in the same style as the <a href="/layout/dist/icons.html">layout icons</a>.
		Media is mid grey, text is dark bars (white when it sits on the media). Each file in <code>dist/icons/</code> is named after the token it stands for.
		Sets marked First cover the common choices; an editor picks the layout first and the later sets appear for the layouts they apply to.</p>
${sections}
	</main>
</body>
</html>
`
}

export function build() {
	const sets = loadSets()
	fs.rmSync(OUT, { recursive: true, force: true })
	fs.mkdirSync(OUT, { recursive: true })
	const seen = new Map()
	for (const set of sets) {
		for (const icon of set.icons) {
			const file = fileName(icon.id)
			if (seen.has(file)) throw new Error(`Duplicate icon ${file} in ${set.file} and ${seen.get(file)}`)
			seen.set(file, set.file)
			fs.writeFileSync(path.join(OUT, file), renderIcon(icon, icon.id))
		}
	}
	fs.writeFileSync(PAGE, renderPage(sets))
	console.log(`✓ ${seen.size} card icons from ${sets.length} sets → dist/icons/, demo/icons.html`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build()
