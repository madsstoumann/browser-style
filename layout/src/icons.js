import fs from 'fs'
import path from 'path'
import { buildMotionIcons } from './motion-icons.js'

/* Right triangle in the box, its right angle in the named corner (ts te bs be): conveyor direction arrows */
function cornerPath(x, y, w, h, corner) {
	const p = { ts: [[x, y + h], [x, y], [x + w, y]], te: [[x, y], [x + w, y], [x + w, y + h]], bs: [[x, y], [x, y + h], [x + w, y + h]], be: [[x + w, y], [x + w, y + h], [x, y + h]] }[corner]
	return p.map(([px, py], i) => `${i ? 'L' : 'M'}${+px.toFixed(2)} ${+py.toFixed(2)}`).join('') + 'Z'
}

/* Turned panel: a trapezoid whose `narrow` edge (s or e) is shorter by a fifth of the height, the tilt() icon's side items */
function trapPath(x, y, w, h, narrow) {
	const d = h / 5
	const p = narrow === 's' ? [[x, y + d / 2], [x + w, y], [x + w, y + h], [x, y + h - d / 2]] : [[x, y], [x + w, y + d / 2], [x + w, y + h - d / 2], [x, y + h]]
	return p.map(([px, py], i) => `${i ? 'L' : 'M'}${+px.toFixed(2)} ${+py.toFixed(2)}`).join('') + 'Z'
}

/* Pointy-top hexagon filling the box, corners rounded by r */
function hexPath(x, y, w, h, r) {
	const v = [[x + w / 2, y], [x + w, y + h / 4], [x + w, y + h * 3 / 4], [x + w / 2, y + h], [x, y + h * 3 / 4], [x, y + h / 4]]
	const n = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * r / d, a[1] + (b[1] - a[1]) * r / d] }
	const f = num => +num.toFixed(2)
	return v.map((p, i) => {
		const a = n(p, v[(i + 5) % 6]), b = n(p, v[(i + 1) % 6])
		return `${i ? 'L' : 'M'}${f(a[0])} ${f(a[1])}Q${f(p[0])} ${f(p[1])} ${f(b[0])} ${f(b[1])}`
	}).join('') + 'Z'
}

export function renderIcons(layouts, gap = 2, borderRadius = 4) {
	return layouts.map(layout => {
		if (!layout.icon) return null

		return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor">${
			layout.icon.map((rect, index) => {
				const tX = rect.x + (rect.w / 2) - 4
				const tY = rect.y + (rect.h / 2) + 2
				const cls = rect.class ? ` class="${rect.class}"` : ''
				const shape = rect.shape === 'hex'
					? `<path d="${hexPath(rect.x, rect.y, rect.w - gap, rect.h - gap, rect.rx ?? borderRadius / 2)}"${cls} />`
					: rect.shape === 'corner'
						? `<path d="${cornerPath(rect.x, rect.y, rect.w, rect.h, rect.corner)}"${cls} />`
						: rect.shape === 'trap'
							? `<path d="${trapPath(rect.x, rect.y, rect.w - gap, rect.h, rect.narrow)}"${cls} />`
							: null
				return `
        ${shape ?? `<rect rx="${rect.rx ?? borderRadius}" width="${rect.w - gap}" height="${rect.h - gap}" x="${rect.x}" y="${rect.y}"${rect.class ? ` class="${rect.class}"` : ''} />`}${rect.label === false ? '' : `
        <text x="${tX}" y="${tY}%">${index + 1}</text>`}`
			}).join('')
		}${layout.text ? `<text x="50%" y="90%" class="text">${layout.text}</text>` : ''}
    </svg>`
	}).filter(Boolean)
}

export function buildIcons(layoutsDir, outputDir, gap = 2, borderRadius = 4) {
	try {
		if (fs.existsSync(outputDir)) {
			/* files only: motion/ is buildMotionIcons' own folder */
			fs.readdirSync(outputDir, { withFileTypes: true }).filter(entry => entry.isFile()).forEach(entry => {
				fs.unlinkSync(path.join(outputDir, entry.name))
			})
		} else {
			fs.mkdirSync(outputDir, { recursive: true })
		}

		const jsonFiles = fs.readdirSync(layoutsDir).filter(file => file.endsWith('.json'))
		let totalIcons = 0

		jsonFiles.forEach(jsonFile => {
			const filePath = path.join(layoutsDir, jsonFile)
			const data = JSON.parse(fs.readFileSync(filePath, 'utf8'))

			if (data.layouts && Array.isArray(data.layouts)) {
				const icons = renderIcons(data.layouts, gap, borderRadius)
				const prefix = data.prefix || path.basename(jsonFile, '.json')

				icons.forEach((icon, index) => {
					const layout = data.layouts[index]
					const layoutId = layout?.id || (index + 1)
					/* npm cannot pack a `*` in a file name: stack(*) is stack.svg */
					const fileName = layoutId === '*' ? `${prefix}.svg` : `${prefix}(${layoutId}).svg`
					const svgPath = path.join(outputDir, fileName)
					fs.writeFileSync(svgPath, icon)
				})

				if (data.overflowIcons) {
					const overflowIcons = renderIcons(
						Object.entries(data.overflowIcons).map(([id, icon]) => ({ id, icon })),
						gap,
						borderRadius
					)

					overflowIcons.forEach((icon, index) => {
						const overflowEntries = Object.entries(data.overflowIcons)
						const [layoutId] = overflowEntries[index]
						const fileName = `${prefix}(${layoutId})-preview.svg`
						const svgPath = path.join(outputDir, fileName)
						fs.writeFileSync(svgPath, icon)
					})

					totalIcons += overflowIcons.length
					console.log(`✓ Generated ${overflowIcons.length} overflow preview icons from ${jsonFile}`)
				}

				totalIcons += icons.length
				console.log(`✓ Generated ${icons.length} icons from ${jsonFile}`)
			}
		})

		/* icons/overflow.json: one icon per overflow word, overflow(<word>).svg */
		const overflowSource = path.join(layoutsDir, '..', 'icons', 'overflow.json')
		if (fs.existsSync(overflowSource)) {
			const entries = Object.entries(JSON.parse(fs.readFileSync(overflowSource, 'utf8')))
			renderIcons(entries.map(([id, icon]) => ({ id, icon })), gap, borderRadius).forEach((icon, index) => {
				fs.writeFileSync(path.join(outputDir, `overflow(${entries[index][0]}).svg`), icon)
			})
			totalIcons += entries.length
			console.log(`✓ Generated ${entries.length} overflow icons from icons/overflow.json`)
		}

		/* icons/attributes.json: one icon per layout attribute, <attribute>.svg */
		const attrSource = path.join(layoutsDir, '..', 'icons', 'attributes.json')
		if (fs.existsSync(attrSource)) {
			const entries = Object.entries(JSON.parse(fs.readFileSync(attrSource, 'utf8')))
			renderIcons(entries.map(([id, icon]) => ({ id, icon })), gap, borderRadius).forEach((icon, index) => {
				fs.writeFileSync(path.join(outputDir, `${entries[index][0]}.svg`), icon)
			})
			totalIcons += entries.length
			console.log(`✓ Generated ${entries.length} attribute icons from icons/attributes.json`)
		}

		totalIcons += buildMotionIcons(path.join(outputDir, 'motion'))

		console.log(`\n✓ Total: Generated ${totalIcons} SVG icon files\n`)
		return totalIcons
	} catch (error) {
		console.error('Error building icons:', error.message)
		return 0
	}
}
