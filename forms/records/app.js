/**
 * The records demo: search forms, result grids and record editors, as a back-office app built on <data-entry>,
 * <data-grid> and the forms system's rule sets, with the components around them. Docs: readme.md
 */
import { resetData } from './mock-api.js';
import { formToSchema } from '../../ui/data/entry/modules/rules.js';
import '../../ui/data/entry/index.js';
import '../../ui/data/grid/index.js';
import '../../ui/async-loader/index.js';
import '../../ui/msg-box/index.js';
import '../../ui/snack-bar/index.js';
import '../../apps/utilities/print-preview/index.js';

const DATA = new URL('./data/', import.meta.url);
const read = async file => (await fetch(new URL(file, DATA))).json();

const ui = {
	title: document.getElementById('view-title'),
	tools: document.getElementById('view-tools'),
	search: document.getElementById('search'),
	grid: document.getElementById('results'),
	record: document.getElementById('record'),
	back: document.getElementById('back'),
	loader: document.querySelector('async-loader'),
	msgBox: document.querySelector('msg-box'),
	snackBar: document.querySelector('body > snack-bar'),
	print: document.querySelector('print-preview')
};

const lookups = await read('lookups.json');
const labelOf = (list, value) => lookups[list]?.find(entry => String(entry.value) === String(value))?.label ?? value ?? '';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);
const money = value => (value === '' || value == null ? '' : Number(value).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

/* Each table: its search form and rule set, its result columns, and how a record is edited. */
const VIEWS = {
	orders: {
		title: 'Orders',
		search: ['search-orders.form.json', 'search-orders.rules.json'],
		columns: [
			{ field: 'id', label: 'Order', key: true, type: 'number', formatter: 'text' },
			{ field: 'created', label: 'Date', formatter: 'text' },
			{ field: 'customer', label: 'Customer', formatter: 'text' },
			{ field: 'order_type_id', label: 'Type', formatter: 'orderType' },
			{ field: 'status', label: 'Status', formatter: 'status' },
			{ field: 'total', label: 'Total', type: 'number', formatter: 'money', classList: 'ta-end' }
		],
		/* An order keeps data-entry's own schema; the rule set adds the logic. */
		async editor(record) {
			const [schema, rules] = await Promise.all([read('order.schema.json'), read('order.rules.json')]);
			return { schema, rules, record, name: `Order ${record.id ?? '(new)'}` };
		}
	},
	customers: {
		title: 'Customers',
		search: ['search-customers.form.json', 'search-customers.rules.json'],
		columns: [
			{ field: 'id', label: 'Id', key: true, type: 'number', formatter: 'text' },
			{ field: 'name', label: 'Name', formatter: 'text' },
			{ field: 'company', label: 'Company', formatter: 'text' },
			{ field: 'email', label: 'Email', formatter: 'text' },
			{ field: 'city', label: 'City', formatter: 'text' },
			{ field: 'type', label: 'Type', formatter: 'customerType' },
			{ field: 'blocked', label: '', formatter: 'flag' }
		],
		newLabel: 'New customer',
		newCommand: 'new',
		/* A customer has no data-entry schema: the form definition is drawn as one. */
		async editor(record) {
			const [form, rules] = await Promise.all([read('customer.form.json'), read('customer.rules.json')]);
			const { schema } = formToSchema(form, rules);
			schema.headline = '';
			schema.form = {
				action: '/api/customers/:id', method: 'POST', enctype: 'application/json',
				buttons: [...schema.form.buttons.filter(button => button.command), { label: 'Delete', handler: 'delete', type: 'submit' }, { label: 'Save', type: 'submit' }]
			};
			return { schema, rules, form, record, name: record.id ? `${record.first_name} ${record.last_name}` : 'New customer' };
		}
	}
};

ui.grid.formatters = {
	text: escape,
	money,
	orderType: value => escape(labelOf('order_type', value)),
	customerType: value => escape(labelOf('customer_type', value)),
	status: value => `<span data-status="${escape(value)}">${escape(labelOf('order_status', value))}</span>`,
	flag: value => (value ? `<span data-status="blocked">${escape(value)}</span>` : '')
};

/* === API calls, with the loader and a snack on failure === */
async function api(url, init) {
	ui.loader.dispatchEvent(new CustomEvent('loader:start'));
	try {
		const response = await fetch(url, init);
		const body = await response.json();
		if (!response.ok) throw new Error(body.message ?? response.statusText);
		return body;
	} catch (error) {
		ui.snackBar.add(error.message, 'error', 0);
		return null;
	} finally {
		ui.loader.dispatchEvent(new CustomEvent('loader:stop'));
	}
}

/* === Navigation: ?view=orders, ?view=orders&id=5003, ?view=customers&id=new === */
const go = (params, replace = false) => {
	const url = `?${new URLSearchParams(params)}`;
	history[replace ? 'replaceState' : 'pushState']({}, '', url);
	route();
};

async function route() {
	const params = new URLSearchParams(location.search);
	const name = VIEWS[params.get('view')] ? params.get('view') : 'orders';
	document.querySelectorAll('[data-view]').forEach(link => link.toggleAttribute('aria-current', link.dataset.view === name));
	if (params.has('id')) await showRecord(name, params.get('id'));
	else await showSearch(name);
}

/* === Search: a form definition drawn by <data-entry>, results in <data-grid> === */
const searchKey = name => `records-search-${name}`;
let shownSearch = null;

async function showSearch(name) {
	const view = VIEWS[name];
	ui.title.textContent = view.title;
	ui.back.hidden = true;
	ui.record.hidden = true;
	ui.tools.replaceChildren();
	if (view.newLabel) {
		const button = Object.assign(document.createElement('button'), { type: 'button', textContent: view.newLabel });
		button.addEventListener('click', () => go({ view: name, id: 'new' }));
		ui.tools.append(button);
	}
	if (shownSearch !== name) {
		const [form, rules] = await Promise.all(view.search.map(read));
		const { schema } = formToSchema(form, rules);
		schema.headline = '';
		schema.form = { buttons: [{ label: 'Clear', type: 'reset', handler: 'clear' }, { label: 'Search', type: 'submit', handler: 'search' }] };
		ui.search.data = JSON.parse(sessionStorage.getItem(searchKey(name)) ?? '{}');
		await ui.search.setRules(rules, { form, schema });
		ui.search.renderAll();
		ui.grid.dataInitialized = false;
		ui.grid.settings = { thead: view.columns };
		shownSearch = name;
	}
	ui.search.hidden = false;
	ui.grid.hidden = false;
	await search(name);
}

async function search(name) {
	const query = Object.fromEntries(Object.entries(ui.search.instance.data ?? {}).filter(([, value]) => value !== null && value !== '' && value !== false));
	sessionStorage.setItem(searchKey(name), JSON.stringify(query));
	const result = await api(`/api/${name}?${new URLSearchParams(query)}`);
	if (!result) return;
	ui.grid.data = { thead: VIEWS[name].columns, tbody: result.data };
	if (!result.total) ui.snackBar.add('Nothing matched the search', 'warning', 3000);
}

ui.search.addEventListener('de:custom', event => {
	const handler = event.detail.submitter?.dataset.handler;
	if (handler === 'search') search(shownSearch);
});
ui.search.addEventListener('reset', () => setTimeout(() => {
	ui.search.data = {};
	ui.search.renderAll();
	search(shownSearch);
}));

/* A click (or Shift+Enter) on a row opens its record. */
ui.grid.addEventListener('dg:rowclick', event => {
	const id = event.detail.row?.id;
	if (id !== undefined) go({ view: shownSearch, id });
});

/* === Records: <data-entry> with the table's rule set === */
let current = null;

async function showRecord(name, id) {
	const view = VIEWS[name];
	ui.search.hidden = true;
	ui.grid.hidden = true;
	ui.tools.replaceChildren();
	ui.back.hidden = false;
	ui.back.href = `?view=${name}`;
	const isNew = id === 'new';
	const result = isNew ? { data: {} } : await api(`/api/${name}/${id}`);
	if (!result) return;
	const editor = await view.editor(structuredClone(result.data));
	current = { name, ...editor };
	ui.title.textContent = editor.name;
	ui.record.data = editor.record;
	ui.record.schema = editor.schema;
	await ui.record.setRules(editor.rules, editor.form ? { form: editor.form, schema: editor.schema } : { schema: editor.schema });
	ui.record.renderAll();
	if (isNew && view.newCommand) ui.record.runCommand(view.newCommand);
	ui.record.hidden = false;
}

ui.record.context = { vatRate: 0.25 };

ui.record.addEventListener('de:custom', async event => {
	const handler = event.detail.submitter?.dataset.handler;
	if (handler === 'delete') {
		const id = ui.record.instance.data.id;
		if (!id) return ui.snackBar.add('This record is not saved yet', 'info', 3000);
		if (!await ui.msgBox.confirm(`Delete ${current.name}? This cannot be undone.`, 'Delete')) return;
		if (await api(`/api/${tableOf()}/${id}`, { method: 'DELETE' })) {
			ui.snackBar.add(`${current.name} was deleted`, 'warning', 4000);
			go({ view: tableOf() }, true);
		}
	}
	if (handler === 'print-invoice') printInvoice(ui.record.instance.data);
});

const tableOf = () => new URLSearchParams(location.search).get('view') ?? 'orders';

ui.record.addEventListener('de:record-created', event => {
	ui.snackBar.add(`Created ${tableOf() === 'orders' ? 'order' : 'customer'} ${event.detail.id}`, 'success', 4000);
	go({ view: tableOf(), id: event.detail.id }, true);
});
/* The saved record comes back from the API: its plain values (a new last_modified_at) are written in place, so data-entry's own snack stays. */
ui.record.addEventListener('de:record-upserted', event => {
	const data = ui.record.instance.data;
	Object.entries(event.detail ?? {}).forEach(([key, value]) => {
		if (value === null || typeof value !== 'object') {
			data[key] = value;
			const control = ui.record.form.elements[key];
			if (control && 'value' in control) control.value = value ?? '';
		}
	});
	shownSearch = null;
});
ui.record.addEventListener('de:command', event => {
	ui.title.textContent = `${current.name}: ${event.detail.name}, not saved`;
	ui.snackBar.add(`${event.detail.name === 'copy' ? 'Copied' : 'Started'}: saving creates a new record`, 'info', 4000);
});

/* === Printing: a template for one order; the result grid prints itself (its printable setting) === */
ui.print.addTemplate('invoice', order => {
	const lines = (order.products ?? []).filter(line => !line._remove);
	return `<style>table { border-collapse: collapse; inline-size: 100%; } th, td { padding: .25em .5em; text-align: start; } :is(th, td):not(:first-child) { text-align: end; } tfoot { border-block-start: 1px solid; }</style>
	<paper-sheet>
		<h1>Invoice ${escape(order.id ?? '')}</h1>
		<p>${escape(order.customer?.company_name || `${order.customer?.first_name ?? ''} ${order.customer?.last_name ?? ''}`)}<br>
		${escape(order.addresses?.[0]?.street_address)}<br>${escape(order.addresses?.[0]?.postal_code)} ${escape(order.addresses?.[0]?.city)}</p>
		<p>Date: ${escape(String(order.created_at ?? '').slice(0, 10))} · ${escape(labelOf('order_type', order.order_type_id))}</p>
		<table>
			<thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead>
			<tbody>${lines.map(line => `<tr><td>${escape(line.name)}</td><td>${escape(line.quantity)}</td><td>${money(line.price)}</td><td>${money(line.price * line.quantity)}</td></tr>`).join('')}</tbody>
			<tfoot>
				<tr><td colspan="3">Subtotal</td><td>${money(order.subtotal)}</td></tr>
				${order.discount ? `<tr><td colspan="3">Discount</td><td>−${money(order.discount)}</td></tr>` : ''}
				${order.shipping_costs ? `<tr><td colspan="3">Shipping</td><td>${money(order.shipping_costs)}</td></tr>` : ''}
				<tr><td colspan="3">VAT</td><td>${money(order.vat)}</td></tr>
				<tr><th colspan="3">Total</th><th>${money(order.total)}</th></tr>
			</tfoot>
		</table>
	</paper-sheet>`;
}, { 'paper-size': 'A4', orientation: 'portrait' });

function printInvoice(order) {
	ui.print.setAttribute('template', 'invoice');
	ui.print.data = order;
	ui.print.preview();
}

document.getElementById('reset-data').addEventListener('click', () => {
	resetData();
	sessionStorage.removeItem(searchKey('orders'));
	sessionStorage.removeItem(searchKey('customers'));
	location.href = '?view=orders';
});

document.querySelector('nav').addEventListener('click', event => {
	const link = event.target.closest('a[data-view]');
	if (!link) return;
	event.preventDefault();
	go({ view: link.dataset.view });
});
ui.back.addEventListener('click', event => {
	event.preventDefault();
	go({ view: tableOf() });
});
window.addEventListener('popstate', route);

await Promise.all(['data-entry', 'data-grid'].map(name => customElements.whenDefined(name)));
route();
