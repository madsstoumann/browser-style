/**
 * Motion icons: renders icons/motion/*.json to dist/icons/motion/<name>.svg, one icon per animation.
 * Same 100×100 language as the layout icons, in currentColor with the light parts as opacity. Docs: docs/icons.md
 * Run: npm run build:icons (in layout), which also builds the layout icons.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const DIR = path.dirname(fileURLToPath(import.meta.url))
export const MOTION_SRC = path.join(DIR, '..', 'icons', 'motion')
export const MOTION_OUT = path.join(DIR, '..', 'dist', 'icons', 'motion')

const RX = 4
const n = v => Math.round(v * 100) / 100
const fillOpacity = s => (s.opacity !== undefined && s.opacity < 1 ? ` fill-opacity="${s.opacity}"` : '')
const strokeOpacity = s => (s.opacity !== undefined && s.opacity < 1 ? ` stroke-opacity="${s.opacity}"` : '')
const stroked = (width, join = true) => ` fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"${join ? ' stroke-linejoin="round"' : ''}`

/* the arrow head: two strokes 12 long, spread 0.62 rad either side of the shaft */
function arrowPath([x1, y1], [x2, y2]) {
	const a = Math.atan2(y2 - y1, x2 - x1), head = 12, spread = 0.62
	const [lx, ly] = [x2 - head * Math.cos(a + spread), y2 - head * Math.sin(a + spread)]
	const [rx, ry] = [x2 - head * Math.cos(a - spread), y2 - head * Math.sin(a - spread)]
	return `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}M${n(lx)} ${n(ly)}L${n(x2)} ${n(y2)}L${n(rx)} ${n(ry)}`
}

export function renderShape(s) {
	switch (s.type) {
		case 'outline': return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${RX}" fill="none" stroke="currentColor" stroke-width="4"${strokeOpacity(s)}/>`
		case 'polygon': return `<polygon points="${s.points}"${fillOpacity(s)}${s.rule ? ` fill-rule="${s.rule}"` : ''}/>`
		case 'circle': return s.stroke
			? `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="none" stroke="currentColor" stroke-width="${s.stroke}"${strokeOpacity(s)}/>`
			: `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}"${fillOpacity(s)}/>`
		case 'ellipse': return `<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"${fillOpacity(s)}/>`
		case 'path': return s.stroke
			? `<path d="${s.d}"${stroked(s.stroke, false)}${strokeOpacity(s)}/>`
			: `<path d="${s.d}"${fillOpacity(s)}/>`
		case 'arrow': return `<path d="${arrowPath(s.from, s.to)}"${stroked(7)}${strokeOpacity(s)}/>`
		default: {
			const rx = s.rx ?? RX
			const turn = s.rotate ? ` transform="rotate(${s.rotate} ${n(s.x + s.w / 2)} ${n(s.y + s.h / 2)})"` : ''
			return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"${rx ? ` rx="${rx}"` : ''}${fillOpacity(s)}${turn}/>`
		}
	}
}

export function renderMotionIcon(icon) {
	return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor">${
		icon.icon.map(s => `\n\t${renderShape(s)}`).join('')
	}\n</svg>\n`
}

/* the file name: the set's prefix and the icon's id, items-fade-up.svg; a set without a prefix uses the id alone */
export const motionFileName = (set, icon) => `${set.prefix ? `${set.prefix}-` : ''}${icon.id}.svg`

/* the attribute and value an icon stands for: animate="fade-up()", animate-self="reveal(hex)", stagger="blr" */
export const motionSpelling = (set, icon) => {
	const attr = icon.attr ?? set.attr
	return attr && icon.token ? `${attr}="${icon.token}"` : ''
}

/* stagger= words have no icons of their own: each draws as its animate twin (docs/icons.md); bare stagger is rise */
export const STAGGER_TWINS = { rise: 'fade-up', fall: 'fade-down', lft: 'fade-left', rgt: 'fade-right', zom: 'zoom-in', fde: 'fade-in', blr: 'blur' }

/* the icons one attribute's value stands for, in order: animate="reveal(polygon) fade-up() slow" → two; tuning words → none */
export function motionIconsFor(sets, attr, value = '') {
	const words = value.trim().split(/\s+/).filter(Boolean)
	const set = sets.find(s => s.attr === (attr === 'stagger' ? 'animate' : attr))
	if (!set) return []
	const byToken = new Map(set.icons.map(icon => [icon.attr ? `${icon.attr}:${icon.token}` : icon.token, icon]))
	if (attr === 'stagger') {
		const word = words.find(w => w in STAGGER_TWINS) ?? 'rise'
		const icon = set.icons.find(i => i.id === STAGGER_TWINS[word])
		return icon ? [{ set, icon, word }] : []
	}
	return words.flatMap(word => {
		const m = word.match(/^([a-z-]+)\(([^)]*)\)$/)
		if (!m) return []
		const icon = byToken.get(m[1] === 'reveal' ? word : `${m[1]}()`)
		return icon ? [{ set, icon, word }] : []
	})
}

export function loadMotionSets(dir = MOTION_SRC) {
	return fs.readdirSync(dir)
		.filter(f => f.endsWith('.json'))
		.map(f => ({ file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
		.sort((a, b) => a.order - b.order)
}

export function buildMotionIcons(outDir = MOTION_OUT, srcDir = MOTION_SRC) {
	const sets = loadMotionSets(srcDir)
	fs.rmSync(outDir, { recursive: true, force: true })
	fs.mkdirSync(outDir, { recursive: true })
	const seen = new Map()
	for (const set of sets) {
		for (const icon of set.icons) {
			const file = motionFileName(set, icon)
			if (seen.has(file)) throw new Error(`Duplicate motion icon ${file} in ${set.file} and ${seen.get(file)}`)
			seen.set(file, set.file)
			fs.writeFileSync(path.join(outDir, file), renderMotionIcon(icon))
		}
	}
	console.log(`✓ Generated ${seen.size} motion icons from ${sets.length} sets → ${path.relative(process.cwd(), outDir) || '.'}`)
	return seen.size
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) buildMotionIcons()
