const styles = new CSSStyleSheet();
styles.replaceSync(`
:host {
	container-type: inline-size;
	display: block;
}
fieldset{
	border: 0;
	display: grid;
	font-family: var(--number-snapper-ff, ui-sans-serif, system-ui);
	margin: 0;
	padding: 0;
	row-gap: var(--number-snapper-rg, 0.875rem);
	text-align: center;
	user-select: none;
}
input {
	background: #0000;
	grid-area: 1 / 1;
	margin: 0;
}
[type=range]:focus-visible { outline: none; }
label {
	display: grid;
	grid-template-columns: 1fr;
	grid-template-rows: 1fr min-content;
	position: relative;
	row-gap: var(--number-snapper-label-rg, .25rem);
}
label:has(:focus-visible) {
	outline: 1px var(--number-snapper-outline-style, solid) var(--number-snapper-outline-c, #CCC);
	outline-offset: var(--number-snapper-outline-off, 4px);
}
label::after {
	background: var(--number-snapper-indicator-bg, light-dark(#555, #EEE));
	border-radius: var(--number-snapper-indicator-bdrs, 3px);
	content: "";
	display: block;
	grid-area: 1 / 1;
	height: var(--number-snapper-indicator-h, 32px);
	isolation: isolate;
	place-self: center;
	pointer-events: none;
	width: var(--number-snapper-indicator-w, 5px);
}
label::before { 
	background: var(--number-snapper-triangle-bg, light-dark(#555, #EEE));
	clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
	content: "";
	display: block;
	height: var(--number-snapper-triangle-h, 5px);
	place-self: end center;
	pointer-events: none;
	width: var(--number-snapper-triangle-w, 10px);
}
legend {
	color: var(--number-snapper-legend-c, light-dark(#222, #EEE));
	display: contents;
	font-size: var(--number-snapper-legend-fs, 0.875rem);
	font-weight: var(--number-snapper-legend-fw, 400);
}
li {
	background: var(--number-snapper-minor-tick-bg, #CCC);
	border-radius: var(--number-snapper-minor-tick-bdrs, 1px);
	height: var(--number-snapper-minor-tick-h, 70%);
	list-style: none;
	scroll-snap-align: center;
	width: var(--number-snapper-minor-tick-w, 1px);
}
li[title],
:host([interval="2"]) li:nth-of-type(2n+1),
:host([interval="3"]) li:nth-of-type(3n+1),
:host([interval="4"]) li:nth-of-type(4n+1),
:host([interval="5"]) li:nth-of-type(5n+1),
:host([interval="10"]) li:nth-of-type(10n+1) {
	background: var(--number-snapper-major-tick-bg, #CCC);
	border-radius: var(--number-snapper-major-tick-bdrs, 2px);
	height: var(--number-snapper-major-tick-h, 100%);
	width: var(--number-snapper-major-tick-w, 2px);
}
ol { all: unset; }
output, [type=number] {
	color: var(--number-snapper-output-c, light-dark(#222, #EEE));
	font-size: var(--number-snapper-output-fs, 2rem);
	font-variant-numeric: tabular-nums;
	font-weight: var(--number-snapper-output-fw, 600);
	text-box: cap text;
}
[type=number] {
	appearance: textfield;
	border: 0;
	field-sizing: content;
	font-family: inherit;
	grid-area: auto;
	justify-self: center;
	min-width: 1ch;
	outline: 0 var(--number-snapper-outline-style, solid) var(--number-snapper-outline-c, #CCC);
	outline-offset: var(--number-snapper-outline-off, 4px);
	padding: 0;
	text-align: center;
}
[type=number]:focus-visible { outline-width: 1px; }
[type=number]::-webkit-inner-spin-button { appearance: none; }
[data-scroll] {
	cursor: ew-resize;
	display: block;
	grid-area: 1 / 1 / 1 / 1;
	inset: 0;
	mask: var(--number-snapper-mask, linear-gradient(to right, #0000, #000 15%, #000 85%, #0000));
	overflow-x: auto;
	overscroll-behavior: none;
	position: absolute;
	scrollbar-width: none;
	scroll-snap-type: x proximity;
}
[data-scroll].grabbing { cursor: grabbing; }
[data-scroll-bg] {
	display: grid;
	grid-template-columns: 50cqi var(--number-snapper-w, 200cqi) 50cqi;
	height: 100%;
	pointer-events: none;
}
[data-scroll-snap] {
	align-items: end;
	display: flex;
	justify-content: space-between;
	scroll-snap-type: x mandatory;
}
[data-scroll]::-webkit-scrollbar { display: none; }
/* snap-to */
:host([data-snap=none]) [data-scroll-snap] {
	scroll-snap-type: none;
}
:host(:not([snap])) li,
:host([snap=none]) li,
:host([snap=value]) li:not([title]),
:host([interval="2"][snap=major]) li:not(:nth-of-type(2n+1)),
:host([interval="3"][snap=major]) li:not(:nth-of-type(3n+1)),
:host([interval="4"][snap=major]) li:not(:nth-of-type(4n+1)),
:host([interval="5"][snap=major]) li:not(:nth-of-type(5n+1)),
:host([interval="10"][snap=major]) li:not(:nth-of-type(10n+1)) {
	scroll-snap-align: none;
}
[type=range],
[type=range]::-webkit-slider-runnable-track,
[type=range]::-webkit-slider-thumb { appearance: none; }
@container (max-width: 400px) { fieldset { --number-snapper-w: var(--number-snapper-w-xs, 600cqi); } }
@container (min-width: 401px) and (max-width: 768px) { fieldset { --number-snapper-w: var(--number-snapper-w-md, 400cqi); } }
@container (min-width: 1400px) { fieldset { --number-snapper-w: var(--number-snapper-w-lg, 100cqi); } }
`);

class NumberSnapper extends HTMLElement {
	static formAssociated = true;
	#A; #E; #boundOnEnd; #boundOnMove; #internals = this.attachInternals(); #isResizing = false; #root; #scrollRange; #value;

	constructor() {
		super();
		this.#root = this.attachShadow({ mode: 'open' });
		this.#root.adoptedStyleSheets = [styles];
		this.#boundOnMove = this.#onMove.bind(this);
		this.#boundOnEnd = this.#onEnd.bind(this);
	}

	connectedCallback() {
		this.#A = {
			currency: this.getAttribute('currency') || 'USD',
			decimals: this.hasAttribute('decimals') ? parseInt(this.getAttribute('decimals'), 10) : 0,
			editable: this.hasAttribute('editable'),
			format: this.getAttribute('format') || 'integer',
			label: this.getAttribute('label') || '',
			lang: this.getAttribute('lang') || 'en-US',
			max: this.hasAttribute('max') ? parseFloat(this.getAttribute('max')) : 100,
			min: this.hasAttribute('min') ? parseFloat(this.getAttribute('min')) : 0,
			snap: this.getAttribute('snap') || 'none',
			step: this.hasAttribute('step') ? parseFloat(this.getAttribute('step')) : 1,
			ticks: this.hasAttribute('ticks') ? parseInt(this.getAttribute('ticks'), 10) : 10,
			unit: this.getAttribute('unit') || null,
			value: this.hasAttribute('value') ? parseFloat(this.getAttribute('value')) : 0
		};
		this.#A.range = this.#A.max - this.#A.min;
		const start = this.#value ?? this.#A.value;
		this.#value = undefined;
		this.#root.innerHTML = `
		<fieldset>
			<legend part="label">${this.#A.label}</legend>
			${ this.#A.editable
				? `<input type="number" name="out" part="output" inputmode="${ Number.isInteger(this.#A.step) ? 'numeric' : 'decimal' }" aria-label="${this.#A.label}" min="${this.#A.min}" max="${this.#A.max}" step="${this.#A.step}">`
				: '<output name="out" part="output"></output>' }
			<label aria-label="${this.#A.label}">
				<input type="range" name="in" min="${this.#A.min}" max="${this.#A.max}" step="${this.#A.step}" value="${start}">
				<span data-scroll tabindex="-1">
					<span data-scroll-bg aria-hidden="true">
						<i></i>
						<ol data-scroll-snap part="scroll-snap">${ Array.from({ length: this.#A.ticks + 1 }).map((_, i) => {
							const tickValue = Math.round(this.#A.min + (i * this.#A.range / this.#A.ticks));
							return `<li value="${tickValue}"></li>`;
						}).join('')}</ol>
						<i></i>
					</span>
				</span>
			</label>
			<slot name="info"></slot>
		</fieldset>`;

		this.#E = {
			in: this.#root.querySelector('[name="in"]'),
			out: this.#root.querySelector('[name="out"]'),
			scroll: this.#root.querySelector('[data-scroll]'),
			snap: this.#root.querySelector('[data-scroll-snap]')
		};

		this.#scrollRange = this.#E.scroll.scrollWidth - this.#E.scroll.clientWidth;
		new ResizeObserver(() => {
			this.#isResizing = true;
			this.#scrollRange = this.#E.scroll.scrollWidth - this.#E.scroll.clientWidth;
			this.#place();
			setTimeout(() => { this.#isResizing = false }, 200);
		}).observe(this.#E.scroll);

		this.#E.scroll.addEventListener('pointerdown', this.#onStart.bind(this));
		this.#root.addEventListener('input', ({ target }) => target === this.#E.out ? this.#onType() : this.#update());
		if (this.#A.editable) this.#E.out.addEventListener('change', () => this.#onType(true));
		this.#E.scroll.addEventListener('scroll', () => this.#update(true));
		this.#update();
	}

	formResetCallback() { this.value = this.#A.value; }

	get form() { return this.#internals.form; }
	get name() { return this.getAttribute('name') ?? ''; }
	set name(name) { this.setAttribute('name', name); }
	get value() { return this.#value ?? parseFloat(this.getAttribute('value') ?? 0); }
	set value(value) {
		if (!this.#E) { this.#value = Number(value); return; }
		this.#E.in.value = value;
		this.#update();
	}

	#format(num) {
		if (this.#A.format === 'integer') return num;
		const options = {
			style: this.#A.format,
			minimumFractionDigits: this.#A.decimals,
			maximumFractionDigits: this.#A.decimals,
			...(this.#A.format === 'currency' && { currency: this.#A.currency }),
			...(this.#A.format === 'unit' && this.#A.unit && { unit: this.#A.unit }),
		};
		return new Intl.NumberFormat(this.#A.lang, options).format(num).replace(/\u00A0/g, ' ');
	}

	#update(fromScroll = false) {
		if (this.#isResizing && fromScroll) return;
		const val = fromScroll
			? this.#A.min + ((this.#E.scroll.scrollLeft / this.#scrollRange) * this.#A.range)
			: parseFloat(this.#E.in.value);

		const value = +(Math.round(val / this.#A.step) * this.#A.step).toFixed(10);
		if (value === this.#value) return;
		this.#value = value;
		this.#internals.setFormValue(String(value));

		const formattedValue = this.#format(value);
		this.#E.out.value = this.#A.editable ? value : formattedValue;
		this.#E.in.ariaValueText = formattedValue;
		this.#E.in.value = value;
		if (!fromScroll) this.#place();

		this.dispatchEvent(new CustomEvent('change', {
			detail: { value, formattedValue }, bubbles: true, composed: true
		}));
	}

	#place() {
		this.#E.scroll.scrollLeft = ((this.#value - this.#A.min) / this.#A.range) * this.#scrollRange;
	}

	// A number on its way (1 of 120) waits; Enter or leaving the field holds it to min, max and step
	#onType(done = false) {
		const { out } = this.#E;
		if (out.value !== '' && (done || out.validity.valid)) this.value = out.value;
		if (done) out.value = this.#value;
	}

	#onMove(e) {
		this.#E.scroll.scrollLeft = this.#E.scroll.dataset.scroll - (e.clientX - this.#E.scroll.dataset.pointer);
	}

	#onEnd() {
		this.#E.scroll.classList.remove('grabbing');
		document.removeEventListener('pointermove', this.#boundOnMove);
		document.removeEventListener('pointerup', this.#boundOnEnd);
		document.removeEventListener('pointercancel', this.#boundOnEnd);
	}

	#onStart(e) {
		e.stopPropagation();
		this.#E.scroll.dataset.pointer = e.clientX;
		this.#E.scroll.dataset.scroll = this.#E.scroll.scrollLeft;
		this.#E.scroll.classList.add('grabbing');
		this.#E.scroll.setPointerCapture(e.pointerId);
		document.addEventListener('pointermove', this.#boundOnMove);
		document.addEventListener('pointerup', this.#boundOnEnd);
		document.addEventListener('pointercancel', this.#boundOnEnd);
	}
}

customElements.define('number-snapper', NumberSnapper);
