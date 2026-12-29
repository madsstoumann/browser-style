/**
 * Card options demo — renders the demo/options*.html pages from icons/*.json: one live card per icon.
 * Called by icons.build.js, so a new icon gets its demo on the next build. Docs: docs/icons.md
 */

const CDN = 'https://v4.browser.style/cdn-cgi/image/format=auto,quality=80'
const WIDTHS = [240, 320, 480, 720]

/* one photo per set, so a page does not repeat one image 50 times */
const PHOTO = {
	'layout.json': 'government.png', 'ovr.json': 'mindfulness.png', 'plc.json': 'gastronomy.png',
	'legibility.json': 'autumn.jpg', 'scm-strength.json': 'hubble.png', 'scm-reach.json': 'hubble.png',
	'spl.json': 'finance.png', 'off.json': 'sport-match.png', 'asr.json': 'elephants.png', 'tal.json': 'quantum.png', 'scl.json': 'river.png', 'wid.json': 'river.png',
	'obp.json': 'hammershus.png', 'rds.json': 'mindfulness.png', 'shp.json': 'mindfulness.png', 'media.json': 'elephants.png',
	'hover.json': 'gastronomy.png', 'motion.json': 'hammershus.png', 'headline.json': 'river.png', 'frame.json': 'finance.png', 'theme.json': 'hammershus.png',
	'furniture.json': 'ergochair.png', 'reveal.json': 'movie_01.png', 'reveal-icon.json': 'movie_02.png',
	'carousel.json': 'river.png', 'lightbox.json': 'river.png'
}
const SLIDES = [
	{ file: 'river.png', label: 'River', date: '2023' },
	{ file: 'mindfulness.png', label: 'Forest', date: '2024' },
	{ file: 'hammershus.png', label: 'Castle', date: '2025' },
	{ file: 'gastronomy.png', label: 'Food', date: '2026' }
]
const MORE = [{ file: 'city.png', label: 'City' }, { file: 'elephants.png', label: 'Wildlife' }, { file: 'autumn.jpg', label: 'Autumn' }]

/* eyebrow + headline per set, so the text matches the photo */
const COPY = {
	'furniture.json': { eyebrow: 'Office', headline: 'Ergo task chair', summary: 'Mesh back, adjustable arms and a seat that slides.' },
	'reveal.json': { eyebrow: 'Action thriller', headline: 'Vault Zero', summary: 'A crew of five, one night and the hardest vault in the city.' },
	'reveal-icon.json': { eyebrow: 'Science fiction', headline: 'Far Frontier', summary: 'A cargo crew answers a distress call from a ship that left Earth a century ago.' }
}
const TEXT = {
	full: { eyebrow: 'Travel', headline: 'Ten quiet places to visit this spring', summary: 'Small towns, slow trains and long walks, picked by our readers.' },
	long: { eyebrow: 'Travel', headline: 'Ten quiet places to visit this spring', summary: 'Small towns, slow trains and long walks, picked by our readers. Each stop has a bakery worth the trip, a bench with a view and a station within an hour of the next one, so the whole route works without a car.' },
	short: { eyebrow: 'Travel', headline: 'Ten quiet places to visit' },
	headline: { headline: 'Ten quiet places to visit' }
}

/* sets that read better one card per row */
const ONE = new Set(['wid.json'])
/* a line under the set description */
const HINT = {
	'hover.json': 'Hover the cards to compare.',
	'motion.json': 'Scroll the page to see it move.',
	'headline.json': 'The card replays the rise each time it scrolls into view.',
	'reveal.json': 'Click a card to open it.',
	'reveal-icon.json': 'Click a card to open it.',
	'carousel.json': 'Swipe, or use the controls.',
	'lightbox.json': 'Open the gallery with the button in the corner.'
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const join = (...t) => t.flat().filter(Boolean).join(' ')
const attrs = o => Object.entries(o).filter(([, v]) => v).map(([a, v]) => ` ${a}="${v}"`).join('')

function img(file, esc, extra = '') {
	if (file.endsWith('.svg')) return `<img src="/assets/images/${esc(file)}" alt="" loading="lazy" decoding="async"${extra}>`
	const srcset = WIDTHS.map(w => `${CDN},width=${w}/assets/images/${file} ${w}w`).join(', ')
	return `<img src="/assets/images/${esc(file)}" alt="" srcset="${srcset}" sizes="auto, (min-width: 720px) 24rem, 100vw" loading="lazy" decoding="async"${extra}>`
}

const pick = (k, attr, ...t) => { k[attr].push(...t); k.pick.push(...t) }

/* one icon → the card it stands for: host attributes, furniture, slides, text */
export function spec(set, icon) {
	const id = icon.id
	const k = { host: 'ui-card', variant: [], media: ['asr(4/3)'], content: [], theme: '', ui: {}, furniture: '', slides: null, text: 'short', pick: [] }
	switch (set.file) {
		case 'layout.json':
			k.text = 'full'
			if (id === 'ovr') { pick(k, 'variant', 'ovr(bs)'); k.media.push('scm') }
			else pick(k, 'variant', id)
			if (id === 'vis(content)') k.content.push('pad(md)'), k.variant.push('bdr'), k.media = []
			break
		case 'ovr.json': pick(k, 'variant', id); k.media.push('scm'); break
		case 'plc.json': k.variant.push('row'); k.media = ['asr(1/1)']; pick(k, 'content', id); k.content.push({ c: 'tal(ctr)', e: 'tal(end)' }[id.at(-2)]); break
		case 'legibility.json':
			k.variant.push('ovr(bs)')
			if (id === 'scm') pick(k, 'media', 'scm')
			if (id === 'pnl(sld)') { pick(k, 'content', 'pnl(sld)'); k.content.push('rds(md)', 'pad(md)'); k.ui.style = '--ui-content-panel-m: var(--spacing-md)' }
			if (id === 'glass') { k.ui.theme = 'glass'; k.pick.push('glass'); k.content.push('pnl(sld)', 'rds(md)', 'pad(md)'); k.ui.style = '--ui-content-panel-m: var(--spacing-md)' }
			break
		case 'scm-strength.json': case 'scm-reach.json': k.variant.push('ovr(bs)'); k.media.push('scm'); pick(k, 'media', id); break
		case 'spl.json': k.variant.push('row'); pick(k, 'variant', id); break
		case 'off.json': k.variant.push('col'); k.theme = id === 'off(txt)' ? 'gray-800' : 'gray-100'; k.text = 'full'; pick(k, 'variant', ...(id === 'off(txt)' ? ['off(lg)', id] : [id])); break
		case 'asr.json': k.variant.push('col'); k.media = []; pick(k, 'media', id); k.text = 'headline'; break
		case 'tal.json': k.variant.push('col'); k.media = ['asr(16/9)']; pick(k, 'content', id); k.text = 'full'; break
		case 'scl.json': k.variant.push('col'); k.media = ['asr(16/9)']; pick(k, 'content', id); k.text = 'full'; break
		case 'wid.json': k.variant.push('vis(content)', 'bdr'); k.media = []; k.content.push('pad(md)'); pick(k, 'content', id); k.text = 'long'; break
		case 'obp.json': k.variant.push('vis(media)'); k.media = ['asr(3/4)']; pick(k, 'media', id); break
		case 'rds.json': k.variant.push('vis(media)'); k.media = [id === 'rds(pill)' ? 'asr(2/1)' : 'asr(1/1)']; pick(k, 'variant', id === 'squircle' ? 'rds(2xl-sq)' : id); break
		case 'shp.json': k.host = 'ui-media'; k.media = ['asr(1/1)']; pick(k, 'media', id); break
		case 'media.json':
			k.variant.push('vis(media)'); k.media = ['asr(1/1)']
			pick(k, 'media', id === 'tnt' ? 'tnt(accent-700)' : id)
			break
		case 'hover.json':
			k.variant.push('col')
			if (id === 'hov(shape)') pick(k, 'media', 'hov(shape)', 'shp(pt-d)')
			else if (id !== 'hov(none)') pick(k, 'media', id)
			break
		case 'motion.json': k.variant.push('col'); k.media = ['asr(16/9)']; pick(k, 'media', id); break
		case 'headline.json': k.variant.push('col'); k.media = ['asr(16/9)']; pick(k, 'content', id); k.text = 'full'; k.replay = true; break
		case 'frame.json': k.variant.push('col'); pick(k, 'variant', id); break
		case 'theme.json': theme(k, id); break
		case 'furniture.json': furniture(k, id); break
		case 'reveal.json': reveal(k, id); break
		case 'reveal-icon.json':
			k.host = 'ui-reveal'; k.media = ['asr(3/4)', 'scm']; k.variant.push(id === 'ico(bs)' ? 'ovr(ts)' : 'ovr(bs)', 'exp'); pick(k, 'variant', id)
			break
		case 'carousel.json': carousel(k, id); break
		case 'lightbox.json':
			k.variant.push('col'); k.text = 'headline'; k.slides = SLIDES; k.popover = true
			k.media.push('nav', 'lightbox(bs)'); pick(k, 'media', id)
			break
	}
	return k
}

const THEME = { 'theme(tint)': 'accent-100', 'theme(dark)': 'gray-900 dark', 'theme(glass)': 'glass border' }
function theme(k, id) {
	k.variant.push('col'); k.text = 'full'
	if (THEME[id]) { k.theme = THEME[id]; k.pick.push(...THEME[id].split(' ')) }
	if (id === 'theme(glass)') { k.stage = true; k.variant = ['vis(content)']; k.media = []; k.content.push('pad(lg)') }
}

const FURNITURE = {
	chip: ['chip(ts)', '<ui-chip>New</ui-chip>'],
	sticker: ['sticker(te) sticker(red-700)', '<ui-sticker><small>SAVE</small><strong>20%</strong></ui-sticker>'],
	save: ['save(be)', id => `<ui-save><button type="button" command="--save" commandfor="${id}" aria-label="Save Ergo chair"><ui-icon type="shape" shape="heart" variant="outline"></ui-icon></button></ui-save>`],
	play: ['play(cc)', '<ui-play><button type="button" aria-label="Play"><ui-icon type="play-pause"></ui-icon></button></ui-play>'],
	beacon: ['beacon(ts)', '<ui-beacon>In stock</ui-beacon>'],
	lightbox: ['nav lightbox(bs)', null],
	energy: ['energy(be)', '<ui-energy type="phone" grade="B" role="img" aria-label="Energy class B on a scale from A to G">B</ui-energy>'],
	marquee: ['marquee(top) marquee(red-700) marquee(sm)', '<ui-marquee aria-label="SPRING SALE • SPRING SALE • SPRING SALE • SPRING SALE • "></ui-marquee>'],
	ai: ['ai(bs)', '<ui-ai aria-description="This image was generated with AI.">Generated</ui-ai>']
}

function furniture(k, id) {
	k.variant.push('col')
	const [tokens, html] = FURNITURE[id]
	pick(k, 'media', ...tokens.split(' '))
	k.furniture = html
	if (id === 'lightbox') k.slides = SLIDES, k.popover = true
	if (id === 'energy') { k.photo = 'phone-blue.svg'; k.media[0] = 'asr(3/4)'; k.copy = { eyebrow: 'Phones', headline: 'Nova X, blue' }; k.mediaStyle = '--ui-media-bg: hsl(220, 20%, 96%)' }
}

function reveal(k, id) {
	k.media = ['asr(3/4)', 'scm']
	if (id === 'static') { k.variant.push('ovr(bs)'); k.content.push('scl(lg)'); return }
	k.host = 'ui-reveal'
	k.variant.push('ovr(bs)')
	const anim = { exp: ['exp'], 'flp(top)': ['flp(top)', 'scr'], 'flp(btm)': ['flp(btm)', 'scr'], 'flp(lft)': ['flp(lft)', 'scr'], 'flp(rgt)': ['flp(rgt)', 'scr'], 'sld(top)': ['sld(top)', 'scr'], 'sld(btm)': ['sld(btm)', 'scr'], 'sld(lft)': ['sld(lft)', 'scr'], 'sld(rgt)': ['sld(rgt)', 'scr'], grw: ['grw', 'scr'], pop: ['exp', 'pop'] }[id]
	pick(k, 'variant', ...anim)
	k.variant.push('ico(te)', 'ico(drk)')
	k.face = /^(flp|sld)/.test(id) || id === 'grw'
	k.toggle = { 'sld(top)': 'arrow-cross down', 'sld(btm)': 'arrow-cross up', 'sld(lft)': 'arrow-cross right', 'sld(rgt)': 'arrow-cross left', pop: 'arrow-cross upright' }[id]
}

const CAROUSEL = {
	mrk: ['nav(mrk)', 'mrk(blw)'],
	'mrk(pll)': ['nav(mrk)', 'mrk(pll)', 'mrk(blw)'],
	'mrk(bar)': ['nav(mrk)', 'mrk(bar)', 'mrk(blw)'],
	'mrk(tmb)': ['nav(mrk)', 'mrk(tmb)', 'mrk(blw)'],
	arw: ['nav(arw)'],
	'mrk(bc)': ['nav(mrk)', 'mrk(bc)'],
	'nav(blw)': ['nav(blw)'],
	'nav(abv)': ['nav(abv)'],
	'mrk(hyb)': ['nav(mrk)', 'mrk(hyb)'],
	'mrk(stp)': ['nav(abv)', 'mrk(stp)', 'mrk(te)'],
	'mrk(dyn)': ['nav(mrk)', 'mrk(dyn)'],
	'mrk(lbl)': ['nav(mrk)', 'mrk(lbl)', 'mrk(blw)'],
	'mrk(tml)': ['nav(mrk)', 'mrk(tml)', 'mrk(blw)'],
	'arw(bare)': ['nav(arw)', 'arw(bare)'],
	'arw(set)': ['nav(arw)', 'arw(set)', 'arw(be)'],
	'arw(out)': ['nav(arw)', 'arw(out)'],
	'axis(y)': ['nav', 'axis(y)']
}

function carousel(k, id) {
	k.variant.push('col')
	k.slides = id === 'mrk(dyn)' ? [...SLIDES, ...MORE] : SLIDES
	k.text = 'headline'
	pick(k, 'media', ...CAROUSEL[id])
	if (id === 'mrk(tmb)') k.thumbs = true
	if (id === 'mrk(lbl)') k.labels = true
	if (id === 'mrk(tml)') k.labels = k.dates = true
}

/* the host tag as shown in the snippet: the picked tokens in bold */
function tag(name, o, k, esc) {
	const parts = Object.entries(o).filter(([, v]) => v).map(([a, v]) =>
		` ${a}=&quot;${v.split(' ').map(t => k.pick.includes(t) ? `<b>${esc(t)}</b>` : esc(t)).join(' ')}&quot;`)
	return `&lt;${name}${parts.join('')}&gt;`
}

const LIGHTBOX_ICON = '<ui-icon><svg viewBox="0 0 24 24"><path d="M7 5.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /><path d="M4.012 7.26a2.005 2.005 0 0 0 -1.012 1.737v10c0 1.1 .9 2 2 2h10c.75 0 1.158 -.385 1.5 -1" /><path d="M17 7h.01" /><path d="M7 13l3.644 -3.644a1.21 1.21 0 0 1 1.712 0l3.644 3.644" /><path d="M15 12l1.644 -1.644a1.21 1.21 0 0 1 1.712 0l2.644 2.644" /></svg></ui-icon>'

function card(set, icon, esc) {
	const k = spec(set, icon)
	const id = `co-${slug(icon.id)}`
	const photo = k.photo ?? PHOTO[set.file]
	const host = { id: typeof k.furniture === 'function' ? id : '', variant: join(k.variant), theme: k.theme, media: join(k.media), content: join(k.content) }
	const base = k.copy ?? COPY[set.file]
	const t = base ? { ...base, summary: k.text === 'full' ? base.summary : '' } : TEXT[k.text]
	const text = (heading = 'h4') => [
		t.eyebrow && `<small data-part="eyebrow">${esc(t.eyebrow)}</small>`,
		`<${heading} data-part="headline">${esc(t.headline)}</${heading}>`,
		t.summary && `<p data-part="summary">${esc(t.summary)}</p>`
	].filter(Boolean).join('')
	const furn = typeof k.furniture === 'function' ? k.furniture(id) : k.furniture
	const lightbox = k.popover ? `<ui-lightbox><button type="button" command="toggle-popover" commandfor="${id}-media" aria-label="View gallery">${LIGHTBOX_ICON}</button></ui-lightbox>` : ''
	const slides = k.slides
		? k.slides.map(s => img(s.file, esc, [
			k.thumbs && ` style="--ui-carousel-thumb-url: url('${CDN},width=160/assets/images/${s.file}')"`,
			k.labels && ` aria-label="${esc(s.label)}"`,
			k.dates && ` data-date="${esc(s.date)}"`
		].filter(Boolean).join(''))).join('')
		: img(photo, esc)
	const mediaAttrs = attrs({ id: k.popover ? `${id}-media` : '', style: k.mediaStyle }) + (k.popover ? ' popover' : '')
	const media = k.media.length || k.slides ? `<ui-media${mediaAttrs}>${lightbox}${slides}${furn ?? ''}</ui-media>` : ''
	const uiContent = `<ui-content${attrs(k.ui)}>${text()}</ui-content>`
	const tags = [tag(k.host, { variant: host.variant, theme: host.theme, media: host.media, content: host.content }, k, esc)]
	if (Object.keys(k.ui).length) tags.push(tag('ui-content', { theme: k.ui.theme }, k, esc))
	if (k.furniture && set.file === 'furniture.json') tags.push(esc(`<ui-${icon.id}>`))
	if (k.popover) tags.push(esc('<ui-media popover>'))
	if (k.face) tags.push(esc('<ui-face>'))

	let html
	if (k.host === 'ui-media') {
		html = `<ui-media media="${join(k.media)}">${img(photo, esc)}</ui-media>`
		tags[0] = tag('ui-media', { media: join(k.media) }, k, esc)
	} else if (k.host === 'ui-reveal') {
		const front = `${media}<ui-content content="scl(lg)">${text('strong')}</ui-content>`
		const back = base?.summary ?? TEXT.full.summary
		html = `<ui-reveal${attrs(host)}><details><summary>${k.face ? `<ui-face>${front}</ui-face>` : front}<ui-icon type="${k.toggle ?? 'plus-cross'}" aria-hidden="true"></ui-icon></summary>`
			+ `<ui-content theme="gray-200 ink" content="pad(lg)"><h4>${esc(t.headline)}</h4><p>${esc(back)}</p></ui-content></details></ui-reveal>`
	} else {
		html = `<ui-card${attrs(host)}><cq-box>${media}${uiContent}</cq-box></ui-card>`
	}
	if (k.stage) html = `<div class="glass-stage">${html}</div>`
	if (k.replay) html = `<lay-out animate="fade-up() trigger-replay">${html}</lay-out>`
	return { html, code: tags.map(s => `<code>${s}</code>`).join(' ') }
}

export function renderOptions(sets, renderIcon, esc, { demoCss, page, nav }) {
	const jump = sets.map(s => `<a href="#${slug(s.name)}">${esc(s.name)}</a>`).join(', ')
	const body = sets.map(set => {
		const choices = set.icons.map(icon => {
			const { html, code } = card(set, icon, esc)
			return `
			<section>
				<h3>${renderIcon(icon, `o-${icon.id}`).trim().replace(/\n\s*/g, '')}${esc(icon.label)}</h3>
				<small>${code}</small>
				${html}
			</section>`
		}).join('')
		return `
		<h2 id="${slug(set.name)}">${esc(set.name)} <small><code>${esc(set.token)}</code></small></h2>
		<p>${esc(set.desc)}${HINT[set.file] ? ` ${HINT[set.file]}` : ''}</p>
		<div class="choices${ONE.has(set.file) ? ' one' : ''}">${choices}
		</div>`
	}).join('\n')
	return `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
	<title>Card Options: ${page.title}</title>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="text-scale" content="scale">
	<meta name="color-scheme" content="light dark">
	<meta name="description" content="Card options for ${page.title.toLowerCase()}, each shown with its editor icon and a live card">
	<meta name="referrer" content="no-referrer">
	<link rel="preconnect" href="https://v4.browser.style">
	<link rel="stylesheet" href="${demoCss}">
	<link rel="stylesheet" href="../media.shapes.css">
	<link rel="stylesheet" href="../media.tint.css">
	<link rel="stylesheet" href="/layout/demo.css">
	<style>
		svg text.label[fill="currentColor"] { fill: inherit; }
		.choices > section > h3 svg { color: #333; }
		:is(ui-card, ui-reveal) small:not([data-part]) { color: inherit; }
		:is(ui-card, ui-reveal) [data-part="eyebrow"] { color: var(--ui-content-eyebrow-ink, var(--color-accent-ink)); }
		main > h1 + .demo-pages { margin-block-start: 1rem; }
		main > h2 { border-block: 1px dotted #999; font-weight: 500; margin-block: 2rem 0; padding-block: 1ch; }
		main > h2 small { display: inline; font-size: .75em; }
		.choices { display: grid; gap: 2rem 1.5rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, max(18rem, calc((100% - 1.5rem) / 2))), 1fr)); margin-block: 1rem 2rem; }
		.choices.one { grid-template-columns: minmax(0, 1fr); }
		.choices > section { display: grid; gap: .75rem; grid-row: span 3; grid-template-rows: subgrid; min-inline-size: 0; }
		.choices > section > :last-child { align-self: start; }
		.choices > section > h3 { align-items: center; display: flex; gap: .75rem; margin: 0; }
		.choices > section > h3 svg { flex: none; }
		ui-icon svg { fill: none; height: 100%; stroke-width: var(--ui-icon-svg-stroke, 1.25); width: 100%; }
		.choices > section > small { color: CanvasText; }
		.choices > section > small code { font-size: .8125em; }
		.choices > section > small b { color: var(--color-accent); }
		.glass-stage { background: url('/assets/images/autumn.jpg') center / cover; border-radius: var(--radius-lg); color-scheme: light; padding: var(--spacing-xl); }
		.choices [media*="mrk(lbl)"] { --ui-carousel-label-color: var(--color-text); --ui-carousel-label-border-color: var(--color-border); --ui-carousel-label-bg-current: var(--color-text); --ui-carousel-label-color-current: var(--color-surface); }
	</style>
</head>
<body>
	<!-- GENERATED by ui/card/icons.build.js (options.page.js) from ui/card/icons/*.json — do not edit -->
	<main>
		<h1>Card Options: ${page.title}</h1>
		${nav}
		<p>Every option in this group, shown with its editor icon and a live card. Each set is one choice. The markup under each heading is the card it builds, with the tokens the choice writes in bold. The icons on their own are on <a href="${page.icons}">Card Icons: ${page.title}</a>.</p>
		<p>${jump}</p>
${body}
	</main>
	<script type="module" src="../index.min.js"></script>
	<script type="module">
		if (!CSS.supports('scroll-marker-group: after') || location.search.includes('polyfill'))
			import('/ui/carousel/polyfill/carousel.js');
	</script>
	<script type="module" src="/ui/base/polyfills/attr-fallback.min.js"></script>
	<script type="module" src="/ui/save/save.min.js"></script>
</body>
</html>
`
}
