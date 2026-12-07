/* Countdown — the one script the countdown part needs: once, the seconds from now to its <time datetime>
 * (and to data-end), written as --ui-content-countdown-to / -end; CSS counts from there and writes nothing back.
 * Standalone, no imports. Docs: docs/content.md § Countdown */

const SEL = '[data-part="countdown"]:not([data-live])';
const seconds = (value, now) => Math.max(0, Math.round((Date.parse(value) - now) / 1000));

export function initCountdown(root = document) {
	const now = Date.now();
	for (const el of root.querySelectorAll(SEL)) {
		const at = el.querySelector(':scope > time[datetime]')?.dateTime;
		if (!at || Number.isNaN(Date.parse(at))) continue;
		el.style.setProperty('--ui-content-countdown-to', seconds(at, now));
		if (el.dataset.end && !Number.isNaN(Date.parse(el.dataset.end))) el.style.setProperty('--ui-content-countdown-end', seconds(el.dataset.end, now));
		el.toggleAttribute('data-live', true);
	}
}

initCountdown();
