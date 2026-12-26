/**
 * <data-chart> — writes a table from JSON data into its light DOM; ui-data-chart.css draws it. Docs: readme.md
 * A page that writes the table itself needs the stylesheet only.
 * @version 2.0.0-next.1 · @author Mads Stoumann
 */
const sheet = new CSSStyleSheet();
const loaded = fetch(new URL('ui-data-chart.css', import.meta.url)).then((res) => res.text()).then((css) => sheet.replace(css));

const element = (name, props = {}, ...children) => {
	const node = Object.assign(document.createElement(name), props);
	node.append(...children);
	return node;
};
const set = (node, values) => {
	for (const [key, value] of Object.entries(values)) node.style.setProperty(`--${key}`, value);
	return node;
};
const list = (value) => (Array.isArray(value) ? value : [value]);
const number = (value) => Number(value) || 0;

class DataChart extends HTMLElement {
	#dataset;

	static observedAttributes = ['data'];

	get dataset() { return this.#dataset; }
	get settings() { return this.#dataset?.settings; }
	get data() { return this.#dataset?.data; }

	set dataset(dataset) {
		this.#dataset = dataset;
		this.render();
	}

	attributeChangedCallback(name, before, value) {
		if (value !== null && before !== value) this.load(value);
	}

	/* the stylesheet goes where the chart is: the page, or the shadow root of the component around it */
	connectedCallback() {
		const { adoptedStyleSheets } = this.getRootNode();
		if (adoptedStyleSheets && !adoptedStyleSheets.includes(sheet)) adoptedStyleSheets.push(sheet);
	}

	async load(source) {
		try {
			const [text] = await Promise.all([/^\s*[[{]/.test(source) ? source : fetch(source).then((res) => res.text()), loaded]);
			this.dataset = JSON.parse(text);
		} catch (error) {
			console.error('data-chart: the data could not be read.', error);
		}
	}

	render() {
		const { data, settings = {} } = this;
		if (!Array.isArray(data) || !data.length || data.some((item) => item?.value === undefined)) {
			console.error('data-chart: data must be a list of items with a value.');
			return;
		}
		set(this, { min: settings.min ?? 0, max: settings.max ?? 100, n: data.length });

		const columns = Math.max(...data.map((item) => list(item.value).length));
		const sums = Array(columns).fill(0);
		const rows = data.map((item, row) => {
			const label = element('th', { scope: 'row', textContent: item.label ?? '' });
			if (item.displayLabel === false) label.dataset.quiet = '';
			const tr = element('tr', {}, label, ...list(item.value).map((value, column) => {
				const cell = element('td', { textContent: typeof item.displayValue === 'string' ? item.displayValue : value });
				if (item.displayValue === false) cell.dataset.quiet = '';
				cell.style.cssText = (typeof item.styles === 'string' ? item.styles : item.styles?.[column]) ?? '';
				const type = this.getAttribute('type');
				if (type === 'range') return set(cell, { from: item.from, to: item.to });
				if (type === 'box') return set(cell, { low: item.low, q1: item.q1, median: item.median, q3: item.q3, high: item.high });
				if (type === 'candlestick') {
					const { open, high, low, close } = item;
					cell.dataset.direction = close >= open ? 'up' : 'down';
					return set(cell, { open, high, low, close });
				}
				const near = (step) => number(list((data[row + step] ?? (this.getAttribute('type') === 'radar' ? data.at((row + step) % data.length) : item)).value)[column]);
				set(cell, { v: number(value), pv: near(-1), nv: near(1), av: sums[column] });
				const [b1, b2] = item.bands ?? [];
				for (const [key, extra] of Object.entries({ x: item.x, size: item.size, target: item.target, b1, b2 })) if (extra !== undefined) set(cell, { [key]: extra });
				sums[column] += number(value);
				return cell;
			}));
			if (/\bstacked-full\b/.test(this.getAttribute('options'))) set(tr, { total: list(item.value).reduce((sum, value) => sum + number(value), 0) });
			return tr;
		});

		const axis = this.hasAttribute('reverse') ? settings.yAxis ?? [] : (settings.yAxis ?? []).toReversed();
		const table = element('table', {},
			...(settings.caption ? [element('caption', { textContent: settings.caption })] : []),
			element('thead', { ariaHidden: 'true' }, ...axis.map((text) => element('tr', {}, element('th', { colSpan: columns + 1, textContent: text })))),
			set(element('tbody', {}, ...rows), { total: sums[0] }));
		this.replaceChildren(table, ...(settings.legend ? [element('ul', {}, ...settings.legend.map((text) => element('li', { textContent: text })))] : []));
	}
}

if (!customElements.get('data-chart')) customElements.define('data-chart', DataChart);
export { DataChart };
