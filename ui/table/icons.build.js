/**
 * Table icons — renders icons/*.json to dist/icons/<token>.svg, demo/icons.html and demo/options.html.
 * Same 100×100 style as the layout and card icons. Docs: docs/icons.md
 * Run: node ui/table/icons.build.js (from the repo root) or npm run build:icons (in ui/table)
 *
 * Every icon is a list of table choices ({ "stripeRows": "odd" }), not a list of rects.
 * One generator, drawTable(), turns the choices into an SVG, so a change to the base
 * grid updates every icon.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { renderOptions } from './options.page.js'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(DIR, 'icons')
const OUT = path.join(DIR, 'dist', 'icons')
const PAGE = path.join(DIR, 'demo', 'icons.html')
const OPTIONS = path.join(DIR, 'demo', 'options.html')

const DARK = 'currentColor'
const FILL = { mid: '#999', light: '#CCC', white: '#fff' }
const CLASS = Object.fromEntries(Object.entries(FILL).map(([k, v]) => [v, k]))

/* row state colours, resolved from the ui/base tokens:
   [solid --color-<state>, light-mode row bg = color-mix(in oklab, --color-<state> 15%, #fff)] */
const STATE = {
	active: ['#235db1', '#235db1'],
	selected: ['#235db1', '#e6f2ff'],
	success: ['#016630', '#dce7de'],
	warning: ['#ff8904', '#ffeee1'],
	error: ['#c10007', '#fbdfdb'],
	info: ['#1c398e', '#d9e0ef']
}

/* the base table: every choice at its default */
export const DEFAULTS = {
	lines: 'grid', lineStyle: 'solid', header: 'plain', divider: 'none', corners: 'square', split: 'none',
	stripeRows: 'none', stripeCols: 'none', tint: 'none', size: 'md', widths: 'equal', text: null,
	hoverRow: 'none', hoverCol: 'none', hoverCell: 'none', hoverHeader: 'none', hoverAll: false,
	container: 'none', sticky: 0, caption: 'none', footer: false, row: 'none', align: null, figures: 'proportional',
	pointer: false
}

const n = v => Math.round(v * 100) / 100
const paint = f => f === DARK ? '' : CLASS[f] ? ` class="${CLASS[f]}" fill="${f}"` : ` fill="${f}"`
const rect = (x, y, w, h, f, rx = 1) => `<rect rx="${rx}" width="${n(Math.max(w, 0))}" height="${n(Math.max(h, 0))}" x="${n(x)}" y="${n(y)}"${paint(f)} />`
const clipRect = (x, y, w, h, rx = 0) => `<rect rx="${rx}" width="${n(w)}" height="${n(h)}" x="${n(x)}" y="${n(y)}" />`
const roundPath = (x, y, w, h, r) => {
	r = Math.min(r, w / 2, h / 2)
	return `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h - 2 * r)}a${r} ${r} 0 0 1 -${r} ${r}h-${n(w - 2 * r)}a${r} ${r} 0 0 1 -${r} -${r}v-${n(h - 2 * r)}a${r} ${r} 0 0 1 ${r} -${r}z`
}
const ring = (x, y, w, h, f, r = 2, t = 2) => `<path fill-rule="evenodd"${paint(f)} d="${roundPath(x, y, w, h, r)}${roundPath(x + t, y + t, w - 2 * t, h - 2 * t, Math.max(r - t, 0.5))}" />`
const grey = t => { const v = Math.round(153 + (204 - 153) * t).toString(16); return `#${v}${v}${v}` }
const pointer = (x, y) => `<path transform="translate(${n(x)} ${n(y)})" d="M0 0V17L4.5 13 7.5 19.5 10.5 18 7.5 11.8H13Z" fill="#fff" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />`

/* file name for a token; `/` and spaces cannot sit in a file name */
export const fileName = id => `${id.replace(/[/ ]/g, '-')}.svg`
const slug = id => 'ti-' + id.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')

export function drawTable(choices = {}, id = 'icon') {
	const o = { ...DEFAULTS, ...choices }
	const p = slug(id)
	let frame = '', body = '', top = '', defs = ''
	let A = { x: 0, y: 0, w: 100, h: 100 }

	/* container, scrollbar and caption take room from the table area */
	const scroll = o.container !== 'none'
	if (o.container === 'frame') { frame += ring(0, 0, 100, 100, FILL.mid, 8, 2); A = { x: 5, y: 5, w: 90, h: 90 } }
	let barY = null
	if (scroll) { barY = A.y + A.h - 3; A.h -= 7 }
	if (o.caption !== 'none') {
		frame += rect(A.x, o.caption === 'top' ? A.y : A.y + A.h - 6, A.w * 0.55, 6, DARK, 2)
		if (o.caption === 'top') A.y += 12
		A.h -= 12
	}

	/* columns: three equal; a scrolling table gets a fourth that runs out of view */
	let W = o.text === 'nowrap' ? [26, 48, 22] : o.widths === 'auto' ? [40, 26, 30] : [1, 1, 1]
	if (scroll) W = [...W, o.widths === 'auto' ? 30 : 1]
	const nc = W.length
	const gC = o.split === 'cols' ? 14 : o.lines === 'grid' ? 2 : 0
	const tW = scroll ? A.w * 1.32 : A.w
	const sum = W.reduce((a, b) => a + b, 0)
	const cw = W.map(w => (tW - gC * (nc - 1)) * w / sum)
	const cx = []
	cw.reduce((x, w) => { cx.push(x); return x + w + gC }, A.x)
	const stick = o.container === 'frame' ? +o.sticky : 0
	const shift = stick ? tW - A.w : 0
	const X = c => c >= stick ? cx[c] - shift : cx[c]

	/* rows: a header and two body rows; the header gap is 4 (10 with a divider) */
	const nB = o.size === 'sm' ? 3 : 2
	const gR = o.split === 'rows' ? 12 : o.lines === 'none' ? 0 : 2
	const hG = Math.max(o.divider !== 'none' ? 10 : 4, gR)
	const fG = o.footer ? 6 : 0
	let rh = (A.h - hG - gR * (nB - 1) - fG) / (1 + nB + (o.footer ? 1 : 0))
	if (o.size === 'lg') { rh *= 1.28; defs += `<clipPath id="${p}-lg">${clipRect(0, 0, 100, A.y + A.h)}</clipPath>` }
	const rows = [{ k: 'head', y: A.y }]
	for (let i = 0; i < nB; i++) rows.push({ k: 'body', i, y: A.y + rh + hG + i * (rh + gR) })
	if (o.footer) rows.push({ k: 'foot', y: A.y + rh + hG + nB * rh + (nB - 1) * gR + fG })
	const tY = A.y, bY = rows.at(-1).y + rh

	/* targets: row state on body row 1, hover on the last body row (the middle one for hoverAll), middle column */
	const RS = 0, HR = o.hoverAll ? 0 : nB - 1, HC = 1, TC = 0, WC = 1
	const cut = o.lineStyle !== 'solid' && o.lines !== 'none'
	if (o.row === 'group') rows[1 + RS].k = 'group'

	const fill = (row, c) => {
		if (row.k === 'head') {
			if (o.hoverAll && c === HC) return FILL.mid
			if (o.stripeRows === 'even' && o.header === 'plain') return FILL.mid
			return { plain: FILL.light, light: FILL.mid, dark: DARK }[o.header]
		}
		if (row.k === 'foot') return FILL.mid
		const i = row.i
		let f = FILL.light
		if (o.tint !== 'none') {
			const tv = i / (nB - 1), th = c / (nc - 1)
			f = grey(o.tint === 'vertical' ? tv : o.tint === 'horizontal' ? th : (tv + th) / 2)
		}
		if (o.stripeRows !== 'none' && (i % 2 === 0) === (o.stripeRows === 'odd')) f = FILL.mid
		if (o.stripeCols !== 'none' && (c % 2 === 0) === (o.stripeCols === 'odd')) f = FILL.mid
		if (c < stick) f = FILL.mid
		if (i === RS && o.row !== 'none') f = o.row === 'group' ? FILL.mid : STATE[o.row][1]
		if (i === HR && o.hoverRow === 'fill') f = FILL.mid
		if (c === HC && o.hoverCol === 'fill') f = FILL.mid
		if (i === HR && c === HC && o.hoverCell === 'fill') f = DARK
		if (o.hoverAll && (i === HR || c === HC)) f = FILL.mid
		return f
	}

	const cell = (row, c) => {
		let x = X(c), w = cw[c], y = row.y, h = rh
		/* broken lines are cut later with a mask, so the cells close the gaps */
		if (cut && o.split !== 'cols' && o.lines === 'grid') { if (c > 0) { x -= gC / 2; w += gC / 2 } if (c < nc - 1) w += gC / 2 }
		if (cut && row.k === 'body' && o.split !== 'rows') { if (row.i > 0) { y -= gR / 2; h += gR / 2 } if (row.i < nB - 1) h += gR / 2 }
		/* no gap: overlap neighbours a little so no hairline seams show */
		if (!cut && gC === 0 && c < nc - 1) w += 0.6
		if (!cut && gR === 0 && row.k === 'body' && row.i < nB - 1) h += 0.6
		return rect(x, y, w, h, fill(row, c), cut || gC === 0 || gR === 0 ? 0 : 1)
	}
	const rowCells = (row, cs) => {
		if (row.k === 'group') {
			const x0 = X(cs[0]), x1 = X(cs.at(-1)) + cw[cs.at(-1)]
			return rect(x0, row.y, x1 - x0, rh, FILL.mid) + rect(x0 + 5, row.y + rh / 2 - 2.5, Math.min(36, (x1 - x0) * 0.5), 5, DARK, 2)
		}
		return cs.map(c => cell(row, c)).join('')
	}

	/* units: the whole table, each column or each row, each clipped with the corner radius */
	const cols = [...Array(nc).keys()]
	const moving = cols.filter(c => c >= stick), stuck = cols.filter(c => c < stick)
	const units = []
	if (o.split === 'cols') cols.forEach(c => units.push({ x: X(c), y: tY, w: cw[c], h: bY - tY, c, cells: rows.map(r => cell(r.k === 'group' ? { ...r, k: 'body' } : r, c)).join('') }))
	else if (o.split === 'rows') rows.forEach(r => units.push({ x: X(0), y: r.y, w: tW, h: rh, cells: rowCells(r, moving), stuck: stick ? rowCells(r, stuck) : '' }))
	else units.push({ x: A.x, y: tY, w: scroll ? A.w + 30 : tW, h: bY - tY, cells: rows.map(r => rowCells(r, moving)).join(''), stuck: stick ? rows.map(r => rowCells(r, stuck)).join('') : '' })

	/* sticky: scrolled columns are clipped to the right of the stuck ones */
	if (stick) { const sx = cx[stick - 1] + cw[stick - 1] + gC; defs += `<clipPath id="${p}-s">${clipRect(sx, 0, A.x + A.w - sx + 1, 100)}</clipPath>` }
	const R = o.corners === 'rounded' ? (o.split === 'none' ? 13 : 9) : 4
	let table = units.map((u, k) => {
		defs += `<clipPath id="${p}-u${k}">${clipRect(u.x, u.y, u.w, u.h, R)}</clipPath>`
		const scrolled = stick && (o.split !== 'cols' || u.c >= stick) ? `<g clip-path="url(#${p}-s)">${u.cells}</g>` : u.cells
		return `<g clip-path="url(#${p}-u${k})">${scrolled}${u.stuck || ''}</g>`
	}).join('')

	/* dotted and dashed cell borders: cut the lines with a mask */
	if (cut) {
		let lines = ''
		if (o.lines === 'grid' && o.split !== 'cols') for (let c = 1; c < nc; c++) { const lx = n(X(c) - gC / 2); lines += `<line x1="${lx}" x2="${lx}" y1="${n(tY)}" y2="${n(bY)}" />` }
		if (o.split !== 'rows') for (let i = 1; i < nB; i++) { const ly = n(rows[1 + i].y - gR / 2); lines += `<line x1="0" x2="100" y1="${ly}" y2="${ly}" />` }
		defs += `<mask id="${p}-m"><rect width="100" height="100" fill="#fff" /><g stroke="#000" stroke-width="2.2" stroke-dasharray="${o.lineStyle === 'dotted' ? '2.2 2.2' : '6 3'}">${lines}</g></mask>`
		table = `<g mask="url(#${p}-m)">${table}</g>`
	}
	body += o.size === 'lg' ? `<g clip-path="url(#${p}-lg)">${table}</g>` : table

	/* header divider, drawn in the header gap, and the thicker rule above the footer */
	const xL = A.x, xR = Math.min(A.x + tW, A.x + A.w), dy = rows[0].y + rh + hG / 2, dw = xR - xL
	switch (o.divider) {
		case 'lg': body += rect(xL, dy - 1.5, dw, 3, DARK); break
		case 'xl': body += rect(xL, dy - 2.5, dw, 5, DARK); break
		case 'dotted': for (let x = xL + 1.6; x < xR - 1; x += 5) body += `<circle cx="${n(x)}" cy="${n(dy)}" r="1.6" />`; break
		case 'dashed': for (let x = xL; x < xR; x += 10) body += rect(x, dy - 1.5, Math.min(6, xR - x), 3, DARK, 0.5); break
		case 'double': body += rect(xL, dy - 2.75, dw, 1.5, DARK, 0.5) + rect(xL, dy + 1.25, dw, 1.5, DARK, 0.5); break
		case 'groove': body += rect(xL, dy - 2.5, dw, 2.5, DARK, 0) + rect(xL, dy, dw, 2.5, FILL.mid, 0); break
		case 'ridge': body += rect(xL, dy - 2.5, dw, 2.5, FILL.mid, 0) + rect(xL, dy, dw, 2.5, DARK, 0); break
	}
	if (o.footer) body += rect(xL, rows.at(-1).y - fG / 2 - 1, dw, 2, DARK, 0.5)

	/* text bars: column alignment and figures (first column), wrapping (middle column) */
	const bh = Math.min(6, rh * 0.26)
	if (o.align || o.figures === 'tabular') {
		const x0 = X(TC) + 4, w0 = cw[TC] - 8, al = o.align || 'start'
		const place = w => al === 'center' ? x0 + (w0 - w) / 2 : al === 'end' ? x0 + w0 - w : x0
		const widths = [0.62, 0.4, 0.78, 0.5]
		rows.forEach((r, j) => {
			if (r.k === 'group') return
			const ink = fill(r, TC) === DARK ? FILL.white : DARK, cy = r.y + rh / 2
			if (r.k === 'head') { const w = w0 * 0.7; body += rect(place(w), cy - bh / 2, w, bh, ink, 1.5); return }
			if (o.figures === 'tabular') {
				const k = [3, 2, 4, 3][j % 4], s = Math.min(3.6, bh), g = 1.3, x = place(k * s + (k - 1) * g)
				for (let q = 0; q < k; q++) body += rect(x + q * (s + g), cy - s / 2, s, s, ink, 0.6)
			} else { const w = w0 * widths[j % 4]; body += rect(place(w), cy - bh / 2, w, bh, ink, 1.5) }
		})
	}
	if (o.text) {
		const x0 = X(WC) + 3, w0 = cw[WC] - 6
		rows.forEach(r => {
			if (r.k !== 'body') return
			const cy = r.y + rh / 2
			body += o.text === 'nowrap'
				? rect(x0, cy - bh / 2, w0 * 0.9, bh, DARK, 1.5)
				: rect(x0, cy - bh - 0.8, w0 * 0.95, bh, DARK, 1.5) + rect(x0, cy + 0.8, w0 * 0.55, bh, DARK, 1.5)
		})
	}

	/* hover: fills are drawn above; outlines are dark rings in the gap, moved inside at the table edge */
	const hr = rows[1 + HR], hx = X(HC), hw = cw[HC], O = 2
	const ringIn = (x, y, w, h, f = DARK) => {
		const x0 = Math.max(x, A.x), y0 = Math.max(y, A.y), x1 = Math.min(x + w, A.x + A.w), y1 = Math.min(y + h, A.y + A.h)
		return ring(x0, y0, x1 - x0, y1 - y0, f)
	}
	if (o.hoverRow === 'outline') { const x0 = Math.max(X(0), A.x), x1 = Math.min(X(nc - 1) + cw[nc - 1], A.x + A.w); top += ringIn(x0 - O, hr.y - O, x1 - x0 + 2 * O, rh + 2 * O) }
	if (o.hoverCol === 'outline') top += ringIn(hx - O, tY - O, hw + 2 * O, bY - tY + 2 * O)
	if (o.hoverCell === 'outline') top += ringIn(hx - O, hr.y - O, hw + 2 * O, rh + 2 * O)
	if (o.hoverHeader === 'outline') top += ringIn(hx - O, tY - O, hw + 2 * O, rh + 2 * O, o.header === 'dark' ? FILL.mid : DARK)
	const onHeader = o.hoverHeader !== 'none' && !o.hoverAll && [o.hoverRow, o.hoverCol, o.hoverCell].every(v => v === 'none')
	if (o.pointer) top += pointer(hx + hw * 0.45, (onHeader ? tY : hr.y) + rh * 0.4)

	/* scrollbar: at the start, or at the end when columns are stuck */
	if (scroll) {
		const th = A.w * A.w / tW
		top += rect(stick ? A.x + A.w - th : A.x, barY, th, 3, DARK, 1.5)
		defs += `<clipPath id="${p}-a">${clipRect(A.x, 0, A.w, 100)}</clipPath>`
		body = `<g clip-path="url(#${p}-a)">${body}</g>`
	}
	const lines = [defs && `<defs>${defs}</defs>`, frame, body, top].filter(Boolean)
	return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor">\n\t${lines.join('\n\t')}\n</svg>\n`
}

export function loadSets(dir = SRC) {
	return fs.readdirSync(dir)
		.filter(f => f.endsWith('.json'))
		.map(f => ({ file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
		.sort((a, b) => a.order - b.order)
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

function renderPage(sets) {
	const total = sets.reduce((sum, s) => sum + s.icons.length, 0)
	let group = ''
	const groups = sets.map(set => {
		const head = set.group !== group ? `\n\t<h2>${esc(set.group)}</h2>` : ''
		group = set.group
		return `${head}
	<h3>${esc(set.name)} <small><code>${esc(set.token)}</code></small></h3>
	<p>${esc(set.desc)}</p>
	<section class="icon-list">${set.icons.map(icon => `
		<div class="icon-item">
			${drawTable(icon.table, icon.id).trim().replaceAll('\n', '\n\t\t\t')}
			<div class="icon-label">${esc(icon.label)}</div>
			<div class="icon-name">${esc(fileName(icon.id).replace('.svg', ''))}</div>
		</div>`).join('')}
	</section>`
	}).join('\n')
	return `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
	<title>Table Icons</title>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="text-scale" content="scale">
	<meta name="color-scheme" content="light dark">
	<meta name="description" content="All table editor icons">
	<link rel="stylesheet" href="/ui/base/index.css">
	<link rel="stylesheet" href="/layout/demo.css">
	<style>
		h3 {
			margin-block-start: 2rem;
		}
		h3 + p {
			margin-block-start: 0.25rem;
		}
		.icon-list {
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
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
			max-width: 120px;
			height: auto;
		}
		.icon-label {
			margin-top: 0.5rem;
		}
		.icon-name {
			font-family: monospace;
			font-size: 0.875rem;
		}
	</style>
</head>
<body>
	<!-- GENERATED by ui/table/icons.build.js from ui/table/icons/*.json — do not edit -->
	<h1>Table Icons</h1>
	<p>All ${total} generated table editor icons, grouped the way an editor picks them. Each name is the file name in <code>dist/icons/</code>.</p>
${groups}
</body>
</html>
`
}

export function build() {
	const sets = loadSets()
	fs.rmSync(OUT, { recursive: true, force: true })
	fs.mkdirSync(OUT, { recursive: true })
	fs.mkdirSync(path.dirname(PAGE), { recursive: true })
	const seen = new Map()
	for (const set of sets) {
		for (const icon of set.icons) {
			const unknown = Object.keys(icon.table || {}).filter(k => !(k in DEFAULTS))
			if (unknown.length) throw new Error(`Unknown choice ${unknown.join(', ')} in ${icon.id} (${set.file})`)
			const file = fileName(icon.id)
			if (seen.has(file)) throw new Error(`Duplicate icon ${file} in ${set.file} and ${seen.get(file)}`)
			seen.set(file, set.file)
			fs.writeFileSync(path.join(OUT, file), drawTable(icon.table, icon.id))
		}
	}
	fs.writeFileSync(PAGE, renderPage(sets))
	fs.writeFileSync(OPTIONS, renderOptions(sets, drawTable, esc))
	console.log(`✓ ${seen.size} table icons from ${sets.length} sets → dist/icons/, demo/icons.html, demo/options.html`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build()
