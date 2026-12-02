/**
 * Scroll Spy — the links' runtime niceties (OPT-IN: the spy itself needs no JS)
 *
 *   1. A jump from a link closes the aside's popover list, which CSS cannot do.
 *   2. A jump lands on its section even when content above it changes height on the way
 *      (`content-visibility: auto`, late images): once the scroll ends, the section is scrolled
 *      to again until it holds still at its scroll margin. A deep link on load gets the same.
 *      The reader's own wheel, touch, key or pointer cancels it.
 *
 * Docs: readme.md § Script
 * @version 1.0.0
 */
const LINK = ':is(ui-scroll-spy, [data-scroll-spy]) a[href^="#"]';
let landing = null, settling = false;

function targetOf(hash) {
	try { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; }
	catch { return null; }
}
const offset = (el) => el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginBlockStart) || 0);

/* scroll to the section again each frame until it holds still for three frames, a second at most */
function settle() {
	if (!landing || settling) return;
	settling = true;
	let frames = 60, still = 0;
	const step = () => {
		const target = landing;
		if (target && Math.abs(offset(target)) > 1) {
			const y = scrollY;
			target.scrollIntoView({ block: 'start', behavior: 'instant' });
			still = scrollY === y ? still + 1 : 0;
		} else still += 1;
		if (target && still < 3 && --frames) requestAnimationFrame(step);
		else { landing = null; settling = false; }
	};
	requestAnimationFrame(step);
}

addEventListener('scrollend', settle);
for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(type, () => { landing = null; }, { passive: true });

document.addEventListener('click', (event) => {
	const link = event.target.closest?.(LINK);
	const target = link && targetOf(link.hash);
	if (!target) return;
	link.closest('[popover]')?.hidePopover?.();
	if (Math.abs(offset(target)) > 1) landing = target;
});

const linked = targetOf(location.hash);
if (linked?.hasAttribute('data-spy')) landing = linked;
