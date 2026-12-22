/**
 * A pretend back end for the records demo: fetch() to /api/… is answered from data/*.json, kept in sessionStorage so
 * edits survive a reload. Each answer waits a little, so the loader shows. Docs: readme.md § The mock API
 */
const BASE = new URL('./data/', import.meta.url);
const KEY = 'records-demo';
const DELAY = 350;
const TABLES = { orders: 'orders.json', customers: 'customers.json' };

let store = null;

async function load() {
	if (store) return store;
	const saved = sessionStorage.getItem(KEY);
	if (saved) return (store = JSON.parse(saved));
	const entries = await Promise.all(Object.entries(TABLES).map(async ([table, file]) => [table, await (await realFetch(new URL(file, BASE))).json()]));
	return (store = Object.fromEntries(entries));
}

const persist = () => sessionStorage.setItem(KEY, JSON.stringify(store));
const wait = () => new Promise(resolve => setTimeout(resolve, DELAY));
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const has = (value, term) => String(value ?? '').toLowerCase().includes(term.toLowerCase());
const fullName = customer => `${customer.first_name} ${customer.last_name}`.trim();
const latest = order => order.statuses?.at(-1)?.status_name ?? 'created';
const stamp = () => new Date().toISOString().slice(0, 19);

/* The rows a result grid shows: a few columns, not the whole record. */
const rows = {
	orders: order => ({ id: order.id, created: order.created_at.slice(0, 10), customer: order.customer?.company_name || fullName(order.customer ?? {}), order_type_id: order.order_type_id, status: latest(order), total: order.total }),
	customers: customer => ({ id: customer.id, name: fullName(customer), company: customer.company_name, email: customer.email, city: `${customer.postal_code} ${customer.city}`, type: customer.type, blocked: customer.blocked ? 'Blocked' : '' })
};

const filters = {
	orders: (order, query) => (!query.q || String(order.id) === query.q.trim() || has(fullName(order.customer ?? {}), query.q) || has(order.customer?.email, query.q) || has(order.customer?.company_name, query.q))
		&& (!query.order_type_id || String(order.order_type_id) === query.order_type_id)
		&& (!query.status || latest(order) === query.status)
		&& (!query.from || order.created_at.slice(0, 10) >= query.from)
		&& (!query.to || order.created_at.slice(0, 10) <= query.to),
	customers: (customer, query) => (!query.name || has(fullName(customer), query.name) || has(customer.company_name, query.name))
		&& (!query.email || has(customer.email, query.email))
		&& (!query.city || has(customer.city, query.city) || has(customer.postal_code, query.city))
		&& (!query.type || customer.type === query.type)
		&& (query.blocked !== 'true' || customer.blocked === true)
};

async function answer(url, init = {}) {
	const [, table, id] = url.pathname.match(/^\/api\/(orders|customers)(?:\/([^/]+))?$/) ?? [];
	if (!table) return json({ success: false, message: `No such endpoint: ${url.pathname}` }, 404);
	const data = (await load())[table];
	const method = (init.method ?? 'GET').toUpperCase();
	await wait();

	if (method === 'GET' && !id) {
		const query = Object.fromEntries(url.searchParams);
		const found = data.filter(record => filters[table](record, query)).map(rows[table]);
		return json({ data: found, total: found.length });
	}
	const record = data.find(entry => String(entry.id) === id);
	if (method === 'GET') return record ? json({ data: record }) : json({ success: false, message: `${table} ${id} not found` }, 404);
	if (method === 'DELETE') {
		if (!record) return json({ success: false }, 404);
		store[table] = data.filter(entry => entry !== record);
		persist();
		return json({ success: true, id: record.id });
	}
	/* POST: an id updates, no id creates. */
	const body = JSON.parse(init.body ?? '{}');
	if (record) {
		Object.assign(record, body, { last_modified_at: stamp() });
		persist();
		return json(record);
	}
	const created = { ...body, id: Math.max(0, ...data.map(entry => entry.id)) + 1 };
	data.push(created);
	persist();
	return json(created);
}

const realFetch = window.fetch.bind(window);

window.fetch = (input, init) => {
	const url = new URL(typeof input === 'string' ? input : input.url, location.href);
	return url.origin === location.origin && url.pathname.startsWith('/api/') ? answer(url, init) : realFetch(input, init);
};

export const resetData = () => {
	sessionStorage.removeItem(KEY);
	store = null;
};
