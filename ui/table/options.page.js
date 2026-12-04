/**
 * Table options demo — renders demo/options.html from icons/*.json: one live table per icon.
 * Called by icons.build.js, so a new icon gets its demo on the next build. Docs: docs/icons.md
 */

/* default choices: write no markup */
const DEFAULTS = new Set([
	'lines-grid', 'td-solid', 'th-plain', 'th-divide-none', 'corners-square', 'split-none',
	'zebrarow-none', 'zebracol-none', 'tint-none', 'size-md', 'widths-auto', 'wrap', 'hover-none',
	'container-none', 'sticky-none', 'caption-none', 'tfoot-none', 'row-none', 'c-start', 'c-proportional'
])

/* sets that need a wide table to show anything */
const WIDE = new Set(['<ui-table>', 'sticky'])

const SMALL = {
	head: ['Planet', 'Radius (km)', 'AU'],
	rows: [['Mercury', '2,440', '0.387'], ['Venus', '6,052', '0.723'], ['Earth', '6,371', '1.000'], ['Mars', '3,390', '1.524']],
	foot: ['Total', '18,253', '']
}
const LARGE = {
	head: ['Planet', 'Radius (km)', 'AU', 'Moons', 'Year', 'Atmosphere'],
	rows: [
		['Mercury', '2,440', '0.387', '0', '88 days', 'Almost none'],
		['Venus', '6,052', '0.723', '0', '225 days', 'Thick carbon dioxide clouds'],
		['Earth', '6,371', '1.000', '1', '365 days', 'Nitrogen and oxygen'],
		['Mars', '3,390', '1.524', '2', '687 days', 'Thin carbon dioxide']
	],
	foot: ['Total', '18,253', '', '3', '', '']
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
const attrs = o => Object.entries(o).filter(([, v]) => v !== undefined).map(([a, v]) => v === '' ? ` ${a}` : ` ${a}="${v}"`).join('')

/* one choice → the attributes and parts it writes */
export function markup(set, icon) {
	const k = { variant: [], table: {}, wrap: {}, tbody: {}, colgroup: {}, row: null, caption: null, foot: false }
	const id = icon.id
	if (WIDE.has(set.token)) k.variant.push('no-wrap')
	if (set.token === 'sticky') k.wrap.frame = ''
	if (!DEFAULTS.has(id)) {
		switch (set.token) {
			case 'data-variant': k.variant.unshift(id); break
			case 'data-hover': k.table['data-hover'] = id.replace('hover-', ''); break
			case 'data-size': k.table['data-size'] = id.replace('size-', ''); break
			case 'data-row': k.row = id.replace('row-', ''); break
			case 'data-cN': {
				const v = id === 'c-tabular' ? 'end tabular' : id.replace('c-', '')
				k.table['data-c2'] = v
				k.table['data-c3'] = v
				break
			}
			case 'data-tint + tinted':
				k.table['data-tint'] = ''
				if (id === 'tint-horizontal') k.colgroup.tinted = ''
				else k.tbody.tinted = id === 'tint-2d' ? '2d' : ''
				break
			case '<ui-table>': if (id === 'frame') k.wrap.frame = ''; break
			case 'sticky': k.wrap.sticky = id.replace('sticky-', '').replace('-', ' '); break
			case '<caption>':
				k.caption = 'The inner planets'
				if (id === 'caption-bottom') k.variant.unshift('caption-bottom')
				break
			case '<tfoot>': k.foot = true; break
		}
	}
	if (id === 'c-proportional') Object.assign(k.table, { 'data-c2': 'end', 'data-c3': 'end' })
	k.table = { 'data-variant': k.variant.join(' '), ...k.table }
	return k
}

function table(set, icon, esc) {
	const k = markup(set, icon)
	const data = WIDE.has(set.token) || set.name === 'Text' ? LARGE : SMALL
	const cells = r => r.map(c => `<td>${esc(c)}</td>`).join('')
	const body = data.rows.map((r, i) => {
		if (i !== 1 || !k.row) return `<tr>${cells(r)}</tr>`
		if (k.row === 'group') return `<tr data-row="group"><td colspan="${data.head.length}">Rocky planets</td></tr>`
		return `<tr data-row="${k.row}">${cells(r)}</tr>`
	}).join('')
	const html = `<ui-table${attrs(k.wrap)}><table${attrs(k.table)}>`
		+ (k.caption ? `<caption>${k.caption}</caption>` : '')
		+ `<colgroup${attrs(k.colgroup)}>${data.head.map(() => '<col>').join('')}</colgroup>`
		+ `<thead><tr>${data.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>`
		+ `<tbody${attrs(k.tbody)}>${body}</tbody>`
		+ (k.foot ? `<tfoot><tr>${cells(data.foot)}</tr></tfoot>` : '')
		+ `</table></ui-table>`
	const snippet = [
		Object.keys(k.wrap).length && `<ui-table${attrs(k.wrap)}>`,
		`<table${attrs(k.table)}>`,
		Object.keys(k.colgroup).length && `<colgroup${attrs(k.colgroup)}>`,
		Object.keys(k.tbody).length && `<tbody${attrs(k.tbody)}>`,
		k.row && `<tr data-row="${k.row}">`,
		k.caption && '<caption>',
		k.foot && '<tfoot>'
	].filter(Boolean)
	const code = snippet.map(s => `<code>${esc(s)}</code>`).join(' ')
	return { html, code }
}

export function renderOptions(sets, drawTable, esc) {
	const groups = [...new Set(sets.map(s => s.group))]
	const nav = groups.map(g => `
			<li><strong>${esc(g)}</strong> ${sets.filter(s => s.group === g).map(s => `<a href="#${slug(s.name)}">${esc(s.name)}</a>`).join(', ')}</li>`).join('')
	const body = sets.map(set => {
		const hint = set.group === 'Hover' ? ' Hover the tables to compare.'
			: WIDE.has(set.token) ? ' Scroll the tables sideways to compare.' : ''
		const choices = set.icons.map(icon => {
			const { html, code } = table(set, icon, esc)
			return `
			<section>
				<h3>${drawTable(icon.table, icon.id).trim().replace(/\n\s*/g, '')}${esc(icon.label)}</h3>
				<small>${code}</small>
				${html}
			</section>`
		}).join('')
		return `
		<h2 id="${slug(set.name)}">${esc(set.name)} <small>${esc(set.group)} · <code>${esc(set.token)}</code></small></h2>
		<p>${esc(set.desc)}${hint}</p>
		<div class="choices">${choices}
		</div>`
	}).join('\n')
	return `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
	<title>Table Options</title>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="text-scale" content="scale">
	<meta name="color-scheme" content="light dark">
	<meta name="description" content="Every table option, shown with its editor icon and a live table">
	<link rel="stylesheet" href="/ui/base/index.css">
	<link rel="stylesheet" href="/ui/table/ui-table.css">
	<link rel="stylesheet" href="/layout/demo.css">
	<script type="module" src="/ui/table/index.js"></script>
	<style>
		main > h2 { border-block: 1px dotted #999; font-weight: 500; margin-block: 2rem 0; padding-block: 1ch; }
		main > h2 small { display: inline; font-size: .75em; }
		.demo-nav { columns: 2 16rem; list-style: none; padding: 0; }
		.choices { display: grid; gap: 2rem 1.5rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, max(18rem, calc((100% - 1.5rem) / 2))), 1fr)); margin-block: 1rem 2rem; }
		.choices > section { display: grid; gap: .75rem; grid-row: span 3; grid-template-rows: subgrid; min-inline-size: 0; }
		.choices > section > :last-child { align-self: start; }
		.choices small { color: CanvasText; }
		.choices small code { font-size: .8125em; }
	</style>
</head>
<body>
	<!-- GENERATED by ui/table/icons.build.js (options.page.js) from ui/table/icons/*.json — do not edit -->
	<main>
		<h1>Table Options</h1>
		<p>Every table option, shown with its editor icon. Each set is one choice, and its live tables sit side by side. The markup under each heading is what that choice writes. The icons themselves are on <a href="icons.html">Table Icons</a>.</p>
		<ul class="demo-nav">${nav}
		</ul>
${body}
	</main>
</body>
</html>
`
}
