import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evaluate, runCommand, validate } from '../index.js';
import { yearsBetween, datePart } from '../modules/dates.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const form = read('../examples/record-order.form.json');
const rules = read('../examples/record-order.rules.json');
const lookups = { order_type: [{ value: 1, label: 'Shop' }, { value: 2, label: 'Web' }] };
const order = () => ({
	id: 7, order_type_id: 1, customer: { customer_id: 4, customer_name: 'Ada', extra: 'dropped' }, created_at: '2026-12-01T10:00',
	discount: 10, shipping_costs: 39,
	products: [{ product_id: 1, price: 100, quantity: 2 }, { product_id: 2, price: 50, quantity: 1 }, { product_id: 3, price: 999, quantity: 1, _remove: true }],
	statuses: [{ status_id: 1 }]
});

test('the record example validates', () => {
	assert.deepEqual(validate(form, rules).errors, []);
});

test('a row marked for removal is kept in a record, but out of sums and checks', () => {
	const state = evaluate(form, rules, { values: order(), lookups });
	assert.equal(state.vars.subtotal, 250);
	assert.equal(state.vars.total, 279);
	assert.deepEqual(state.values.products.at(-1), { product_id: 3, price: 999, quantity: 1, _remove: true });
	assert.equal(state.values.products.length, 3);
});

test('outside record mode a removed row is dropped', () => {
	const state = evaluate({ ...form, record: false }, rules, { values: order(), lookups });
	assert.equal(state.values.products.length, 2);
	assert.equal(state.vars.subtotal, 250);
});

test('a record saves fields that are hidden or on a skipped step; a form does not', () => {
	const input = { values: order(), lookups, context: { orderType: 'vendor' } };
	const record = evaluate(form, rules, input);
	assert.equal(record.fields.discount.visible, false);
	assert.equal(record.values.discount, 10);
	assert.equal(record.vars.total, 289, 'a hidden discount reads as absent in the rules');
	assert.equal(evaluate({ ...form, record: false }, rules, input).values.discount, undefined);
});

test('lock on a step locks every field on it; locked fields are still saved', () => {
	const values = { ...order(), statuses: [{ status_id: 1 }, { status_id: 3 }] };
	const state = evaluate(form, rules, { values, lookups });
	for (const id of ['products', 'discount', 'shipping_costs', 'total']) assert.equal(state.fields[id].locked, true, id);
	assert.equal(state.fields.customer.locked, false);
	assert.equal(state.values.shipping_costs, 39);
	assert.deepEqual(state.explain['products.locked'], ['invoiced-locks']);
});

test('lock is a flag on a plain form too, and wins a tie against unlock', () => {
	const plain = { id: 'f', structure: { layout: [{ type: 'step', id: 's', fields: ['a', 'b'] }] }, properties: { a: { type: 'string' }, b: { type: 'string' } } };
	const set = { rules: [
		{ id: 'one', when: true, then: [{ lock: 'b' }] },
		{ id: 'two', when: true, then: [{ unlock: 'b' }] }
	] };
	const state = evaluate(plain, set, { values: { a: 'x', b: 'kept' } });
	assert.equal(state.fields.b.locked, true);
	assert.equal(state.values.b, 'kept');
	assert.deepEqual(validate(plain, set).errors, []);
});

test('an object field keeps only its declared keys, and rules read into it', () => {
	const set = { ...rules, rules: [...rules.rules, { id: 'ada', when: { '===': [{ var: 'values.customer.customer_name' }, 'Ada'] }, then: [{ require: 'discount' }] }] };
	assert.deepEqual(validate(form, set).errors, []);
	const state = evaluate(form, set, { values: order(), lookups });
	assert.deepEqual(state.values.customer, { customer_id: 4, customer_name: 'Ada' });
	assert.equal(state.fields.discount.required, true);
	const bad = evaluate(form, rules, { values: { ...order(), customer: { customer_id: 'four' } }, lookups });
	assert.deepEqual(bad.issues.filter(issue => issue.field === 'customer').map(({ item, code }) => [item, code]), [['customer_id', 'type']]);
	assert.ok(validate(form, { rules: [{ id: 'x', when: { '===': [{ var: 'values.customer.nope' }, 1] }, then: [] }] }).errors.some(error => error.code === 'field'));
});

test('a lookup gives a choice field its options from the host', () => {
	const state = evaluate(form, rules, { values: { ...order(), order_type_id: 9 }, lookups });
	assert.deepEqual(state.fields.order_type_id.options, [1, 2]);
	assert.ok(state.issues.some(issue => issue.field === 'order_type_id' && issue.code === 'option-unavailable'));
	assert.deepEqual(evaluate(form, rules, { values: { ...order(), order_type_id: 9 } }).fields.order_type_id.options, null);
	const both = structuredClone(form);
	both.properties.order_type_id.options.source = 'types';
	assert.ok(validate(both, rules).errors.some(error => error.code === 'lookup'));
});

test('setValue can compute its value', () => {
	const product = { id: 'p', structure: { layout: [{ type: 'step', id: 's', fields: ['type', 'barcode', 'sku'] }] },
		properties: { type: { type: 'integer' }, barcode: { type: 'string' }, sku: { type: 'string' } } };
	const set = { rules: [{ id: 'book-sku', when: { '===': [{ var: 'values.type' }, 1] }, then: [{ setValue: { field: 'sku', compute: { cat: ['B-', { var: 'values.barcode' }] } } }] }] };
	assert.deepEqual(validate(product, set).errors, []);
	assert.equal(evaluate(product, set, { values: { type: 1, barcode: '978', sku: 'typed' } }).values.sku, 'B-978');
	assert.equal(evaluate(product, set, { values: { type: 2, barcode: '978', sku: 'typed' } }).values.sku, 'typed');
	const self = { rules: [{ id: 'self', when: true, then: [{ setValue: { field: 'sku', compute: { var: 'values.sku' } } }] }] };
	assert.ok(validate(product, self).errors.some(error => error.code === 'cycle'));
});

test('date operators read the date of a date-time, and now is an input', () => {
	assert.equal(yearsBetween('2020-05-01T10:00', '2026-12-22'), 6);
	assert.equal(datePart('2026-12-22T23:59:59.1234567Z', 'day'), 22);
	assert.equal(yearsBetween('2026-02-30T10:00', '2026-12-22'), null);
	const set = { ...rules, rules: [{ id: 'old', when: { '>': [{ daysBetween: [{ var: 'values.created_at' }, { var: 'now' }] }, 14] }, then: [{ lock: 'order' }] }] };
	assert.deepEqual(validate(form, set).errors, []);
	assert.equal(evaluate(form, set, { values: order(), lookups, now: '2026-12-22T09:00' }).fields.customer.locked, true);
});

test('commands: new keeps and sets, copy clears, cases add to them', () => {
	const now = '2026-12-22T09:00';
	assert.deepEqual(runCommand(form, rules, 'new', { values: order(), now }).values, { order_type_id: 1, created_at: now });
	const copy = runCommand(form, rules, 'copy', { values: order(), now });
	assert.equal(copy.values.id, null);
	assert.deepEqual(copy.values.statuses, []);
	assert.deepEqual(copy.values.products, order().products);
	assert.deepEqual(copy.changed.sort(), ['created_at', 'id', 'statuses']);
	const set = { ...rules, commands: { new: { start: 'empty', cases: [
		{ when: { in: [{ var: 'values.order_type_id' }, [1, 3]] }, keep: ['customer'] },
		{ when: { '===': [{ var: 'vars.isInvoiced' }, false] }, set: { discount: { '+': [{ var: 'values.discount' }, 5] } } }
	] } } };
	assert.deepEqual(validate(form, set).errors, []);
	const result = runCommand(form, set, 'new', { values: order() });
	assert.deepEqual(result.values, { customer: order().customer, discount: 15 });
	assert.deepEqual(result.matched, [0, 1]);
	assert.throws(() => runCommand(form, rules, 'nope', {}), /Unknown command/);
	assert.ok(validate(form, { commands: { bad: { keep: ['nope'], start: 'later' } } }).errors.length >= 2);
});
