/**
 * <ui-image-compare> — light DOM wrapper that maps the range value to --ui-image-compare-value.
 * No Shadow DOM. Docs: readme.md
 * @version 4.0.0 · @author Mads Stoumann
 */
class UiImageCompare extends HTMLElement {
	#input = null;
	#update = () => {
		const { min, max, value } = this.#input;
		const lo = Number(min) || 0;
		const hi = max === '' ? 100 : Number(max);
		const percent = ((Number(value) - lo) / (hi - lo)) * 100;
		this.style.setProperty('--ui-image-compare-value', `${percent}%`);
		this.dispatchEvent(new CustomEvent('ui-image-compare:change', { bubbles: true, composed: true, detail: { value: percent } }));
	};

	connectedCallback() {
		this.#input = this.querySelector(':scope > input[type="range"]');
		if (!this.#input) return;
		if (this.hasAttribute('value')) this.#input.value = this.getAttribute('value');
		this.#input.addEventListener('input', this.#update);
		this.#update();
	}

	disconnectedCallback() {
		this.#input?.removeEventListener('input', this.#update);
		this.#input = null;
	}
}

if (!customElements.get('ui-image-compare')) customElements.define('ui-image-compare', UiImageCompare);
export { UiImageCompare };
