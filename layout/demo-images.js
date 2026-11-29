/* Remembers the "Images" switch on the layout demo pages. The switch works without this file; this only carries the choice from page to page. */
const toggle = document.getElementById('demo-images')
if (toggle) {
	try { toggle.checked = localStorage.getItem('layout-demo-images') === 'on' } catch {}
	toggle.addEventListener('change', () => {
		try { localStorage.setItem('layout-demo-images', toggle.checked ? 'on' : 'off') } catch {}
	})
}
