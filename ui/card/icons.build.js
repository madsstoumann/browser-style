/**
 * Card icons — renders icons/*.json to dist/icons/<token>.svg, the icons pages and the options pages.
 * Same 100×100 style as the layout icons. Docs: docs/icons.md
 * Run: node ui/card/icons.build.js (from the repo root) or npm run build:icons (in ui/card)
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { renderOptions } from './options.page.js'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(DIR, 'icons')
const OUT = path.join(DIR, 'dist', 'icons')
const DEMO = path.join(DIR, 'demo')

/* each set's `page` picks its demo page pair */
export const PAGES = [
	{ key: 'layout', title: 'Layout and text', icons: 'icons.html', options: 'options.html' },
	{ key: 'media', title: 'Media and surface', icons: 'icons-media.html', options: 'options-media.html' },
	{ key: 'furniture', title: 'Furniture and interaction', icons: 'icons-furniture.html', options: 'options-furniture.html' }
]
export const pageNav = (page, kind, label) => `<nav class="demo-pages" aria-label="${label}">${PAGES.map(p =>
	`\n\t\t<a href="${p[kind]}"${p === page ? ' aria-current="page"' : ''}>${p.title}</a>`).join('')}\n\t</nav>`
const SITE_DIST = path.join(DIR, '..', '..', 'dist')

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
				? `<path d="${s.d}" fill="none" stroke="${FILL[s.class] ?? 'currentColor'}"${s.class ? ` class="${s.class}"` : ''} stroke-width="${s.stroke}" stroke-linecap="round" stroke-linejoin="round" />`
				: `<path d="${s.d}"${paint(s)} />`]
			case 'ellipse': {
				const clip = `${base}-clip${clips++ || ''}`
				const [x, y, w, h] = s.clip
				return [
					`<clipPath id="${clip}">${rect(x, y, w, h, 0)}</clipPath>`,
					`<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"${paint(s)} clip-path="url(#${clip})" />`
				]
			}
			case 'label': return [`<text x="${s.x}" y="${s.y}" text-anchor="middle" font-size="${s.size}" font-family="system-ui, sans-serif" font-weight="600" class="label" fill="${s.class ? FILL[s.class] ?? 'currentColor' : '#fff'}">${s.text}</text>`]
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

function renderPage(sets, page) {
	const total = sets.reduce((sum, s) => sum + s.icons.length, 0)
	const groups = sets.map(set => `
	<h2>${esc(set.name)}</h2>
	<p>${esc(set.desc)}</p>
	<section class="icon-list">${set.icons.map(icon => `
		<div class="icon-item">
			${renderIcon(icon, icon.id).trim()}
			<div class="icon-name">${esc(fileName(icon.id).replace('.svg', ''))}</div>
		</div>`).join('')}
	</section>`).join('\n')
	return `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
	<title>Card Icons: ${page.title}</title>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="text-scale" content="scale">
	<meta name="color-scheme" content="light dark">
	<meta name="description" content="All card system icons">
	<link rel="stylesheet" href="/ui/base/index.css">
	<link rel="stylesheet" href="/layout/demo.css">
	<style>
		svg text.label[fill="currentColor"] { fill: inherit; }
		.icon-list svg { color: #333; }
		.icon-list {
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
			gap: 1rem;
		}
		.icon-item {
			padding: 1rem;
			border: 1px solid #ccc;
			border-radius: 4px;
			text-align: center;
		}
		.icon-item svg {
			width: 100%;
			max-width: 150px;
			height: auto;
		}
		.icon-name {
			font-family: monospace;
			font-size: 0.875rem;
			margin-top: 0.5rem;
		}
	</style>
</head>
<body>
	<!-- GENERATED by ui/card/icons.build.js from ui/card/icons/*.json — do not edit -->
	<h1>Card Icons: ${page.title}</h1>
	${pageNav(page, 'icons', 'Card icon pages')}
	<p>${total} card icons, grouped by set. Each name is the token, and the file name in <code>dist/icons/</code>. Every option with its live card is on <a href="${page.options}">Card Options: ${page.title}</a>.</p>
${groups}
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
	for (const page of PAGES) {
		const own = sets.filter(s => s.page === page.key)
		if (!own.length) throw new Error(`No icon sets for page ${page.key}`)
		fs.writeFileSync(path.join(DEMO, page.icons), renderPage(own, page))
	}
	const stray = sets.filter(s => !PAGES.some(p => p.key === s.page))
	if (stray.length) throw new Error(`No page for ${stray.map(s => s.file).join(', ')}: set "page" to ${PAGES.map(p => p.key).join(' | ')}`)
	/* the demo bundle is content-hashed (scripts/hash-asset.js): link the current file */
	const demoCss = fs.existsSync(SITE_DIST) && fs.readdirSync(SITE_DIST).find(f => /^demo\.[0-9a-f]+\.min\.css$/.test(f))
	if (demoCss) for (const page of PAGES)
		fs.writeFileSync(path.join(DEMO, page.options), renderOptions(sets.filter(s => s.page === page.key), renderIcon, esc, { demoCss: `/dist/${demoCss}`, page, nav: pageNav(page, 'options', 'Card option pages') }))
	else console.warn('! no dist/demo.<hash>.min.css in the repo root: demo/options.html not written (npm run build:demo-css)')
	console.log(`✓ ${seen.size} card icons from ${sets.length} sets → dist/icons/, ${PAGES.length} icons pages${demoCss ? `, ${PAGES.length} options pages` : ''}`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build()
