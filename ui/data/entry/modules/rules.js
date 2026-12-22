/**
 * The forms system's rule engine (@browser.style/form-rules) in <data-entry>: the schema becomes a form definition in
 * record mode, every change runs evaluate(), and its state is drawn on the rendered form. A form definition can be
 * drawn too: it becomes a data-entry schema. Loaded only when the element has rules. Docs: readme.md § Rules
 */

import { getObjectByPath, setObjectByPath } from './utility.js';

const ENGINE = new URL('../../../../forms/rules/index.js', import.meta.url).href;
const PLAIN = ['string', 'number', 'integer', 'boolean'];
const INPUT_WIDGETS = ['email', 'tel', 'url', 'date', 'time', 'datetime-local', 'hidden', 'color'];
/* Render methods that draw something other than a value: links. */
const NO_VALUE = new Set(['link', 'array-link']);

export const loadEngine = (url = ENGINE) => import(url);

const typeOf = config => [].concat(config?.type ?? []).find(type => type !== 'null');
const attributesOf = config => Object.assign({}, ...(config?.render?.attributes ?? []));
const stepId = key => String(key).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section';
const number = value => (value === undefined || value === '' || Number.isNaN(Number(value)) ? undefined : Number(value));

/* One data-entry property as a form-definition field, or null when it holds no value (a heading, a link, a group). */
function fieldOf(config, plainOnly = false) {
	const type = typeOf(config);
	const render = config?.render ?? {};
	const attributes = attributesOf(config);
	const field = { title: config.title };
	if (NO_VALUE.has(render.method)) return null;
	if (render.method === 'select' && type !== 'array') {
		field.type = 'select';
		field.options = Array.isArray(render.options) ? { choices: render.options.map(({ value, label }) => ({ value, label: String(label ?? value) })) } : { lookup: render.options };
	} else if (!plainOnly && type === 'array' && config.items?.properties) {
		field.type = 'list';
		field.items = { properties: Object.fromEntries(Object.entries(config.items.properties).map(([key, item]) => [key, fieldOf(item, true)]).filter(([, item]) => item)) };
		if (!Object.keys(field.items.properties).length) return null;
	} else if (!plainOnly && type === 'object' && config.properties) {
		field.type = 'object';
		field.properties = Object.fromEntries(Object.entries(config.properties).map(([key, item]) => [key, fieldOf(item, true)]).filter(([, item]) => item));
	} else if (PLAIN.includes(type)) {
		field.type = type;
	} else return null;
	if (typeof config.from === 'string') field.from = config.from;
	if (attributes.required && !field.from) field.required = true;
	const validation = {
		minimum: number(attributes.min), maximum: number(attributes.max),
		minLength: number(attributes.minlength), maxLength: number(attributes.maxlength),
		pattern: attributes.pattern
	};
	Object.keys(validation).forEach(key => validation[key] === undefined && delete validation[key]);
	if (Object.keys(validation).length) field.validation = validation;
	const widget = render.method === 'textarea' ? 'textarea' : render.method === 'richtext' ? 'rich-text' : INPUT_WIDGETS.includes(attributes.type) ? attributes.type : null;
	if (widget) field.ui = { widget };
	return field;
}

/* A data-entry schema as a form definition in record mode. Its sections are the steps: the root fieldset ("main"),
   each group (render.group) and each list. `sections` maps a step id to the data-entry key its fieldset is named by. */
export function schemaToForm(schema, id = schema?.$id ?? 'data-entry') {
	const properties = {};
	const groups = new Map();
	const sections = {};
	const main = [];
	const lists = [];
	for (const [key, config] of Object.entries(schema?.properties ?? {})) {
		const group = config.render?.group;
		/* A group is a section even when nothing in it holds a value (buttons, links), so rules can skip or lock it. */
		if (group && !groups.has(group)) groups.set(group, []);
		const field = fieldOf(config);
		if (!field) continue;
		properties[key] = field;
		if (group) groups.get(group).push(key);
		else if (field.type === 'list') lists.push(key);
		else main.push(key);
	}
	const layout = [];
	const used = new Set();
	const add = (key, fields) => {
		let step = stepId(key);
		while (used.has(step)) step += '-1';
		used.add(step);
		sections[step] = key;
		layout.push({ type: 'step', id: step, name: schema.properties[key]?.title ?? key, fields });
	};
	if (main.length || !layout.length) {
		used.add('main');
		sections.main = 'root';
		layout.push({ type: 'step', id: 'main', name: schema?.title ?? 'Main', fields: main });
	}
	lists.forEach(key => add(key, [key]));
	groups.forEach((fields, key) => add(key, fields));
	return { form: { id: stepId(id), title: schema?.title, record: true, structure: { present: { mode: 'page' }, layout }, properties }, sections };
}

const methodOf = property => {
	const widget = property?.ui?.widget;
	if (property?.type === 'select') return widget === 'radio' ? 'select' : 'select';
	if (widget === 'textarea') return 'textarea';
	if (widget === 'rich-text') return 'richtext';
	return 'input';
};

/* A plain field of a form definition as a data-entry property. */
function propertyOf(property) {
	if (!property || property.type === 'content' || property.type === 'file') return null;
	if (property.type === 'list') {
		return { type: 'array', title: property.title, render: { method: 'array-grid', attributes: [{ part: 'array-grid' }] },
			items: { type: 'object', properties: Object.fromEntries(Object.entries(property.items?.properties ?? {}).map(([key, item]) => [key, propertyOf(item)]).filter(([, item]) => item)) } };
	}
	if (property.type === 'object') {
		return { type: 'object', title: property.title, properties: Object.fromEntries(Object.entries(property.properties ?? {}).map(([key, item]) => [key, propertyOf(item)]).filter(([, item]) => item)) };
	}
	const type = property.type === 'select' ? (property.options?.choices?.every(choice => typeof choice.value === 'number') ? 'number' : 'string') : property.type === 'integer' ? 'number' : property.type;
	const attributes = [];
	const widget = property.ui?.widget;
	if (property.type === 'boolean') attributes.push({ type: 'checkbox' });
	else if (INPUT_WIDGETS.includes(widget)) attributes.push({ type: widget });
	else if (type === 'number' && property.type !== 'select') attributes.push({ type: 'number' });
	if (property.required) attributes.push({ required: 'required' });
	const validation = property.validation ?? {};
	[['minimum', 'min'], ['maximum', 'max'], ['minLength', 'minlength'], ['maxLength', 'maxlength'], ['pattern', 'pattern']]
		.forEach(([from, to]) => validation[from] !== undefined && attributes.push({ [to]: validation[from] }));
	if (property.ui?.step !== undefined) attributes.push({ step: property.ui.step });
	if (property.from?.startsWith('vars.')) attributes.push({ readonly: 'readonly' });
	const render = { method: methodOf(property), attributes };
	if (property.type === 'select') {
		render.options = property.options?.lookup ?? (property.options?.choices ?? []).map(({ value, label }) => ({ value, label }));
		/* An optional choice can be left empty. */
		if (!property.required) render.emptyOption = property.ui?.placeholder ?? '';
	}
	return { type, title: property.title, render };
}

/* A form definition as a data-entry schema: its first step is the root fieldset, every other step a group, and each
   command of the rule set a button. Returns the schema and the step → section map. */
export function formToSchema(definition, ruleSet = {}) {
	const form = definition?.fields && definition?.model ? { ...definition.fields, id: definition.id } : definition;
	const rules = ruleSet?.fields && ruleSet?.model ? ruleSet.fields : ruleSet;
	const steps = (form?.structure?.layout ?? []).filter(entry => entry?.type === 'step');
	const properties = {};
	const sections = {};
	const taken = new Set(Object.keys(form?.properties ?? {}));
	steps.forEach((step, index) => {
		let group = null;
		if (index > 0) {
			group = String(step.id).replace(/-/g, '_');
			while (taken.has(group)) group += '_section';
			taken.add(group);
			properties[group] = { title: step.name ?? step.id };
		}
		sections[step.id] = group ?? 'root';
		/* An object's fields are drawn under a sub-heading in the section, so it goes after the plain fields. */
		const fields = step.fields ?? [];
		[...fields.filter(id => form.properties?.[id]?.type !== 'object'), ...fields.filter(id => form.properties?.[id]?.type === 'object')].forEach(id => {
			const property = propertyOf(form.properties?.[id]);
			if (!property) return;
			if (group && property.type !== 'array') property.render = { ...(property.render ?? {}), group };
			if (property.type === 'array') sections[step.id] = group ? sections[step.id] : id;
			properties[id] = property;
		});
	});
	const buttons = Object.entries(rules?.commands ?? {}).map(([name, command]) => ({ label: command.title ?? name, command: name }));
	return {
		schema: { type: 'object', title: steps[0]?.name ?? form?.title, headline: form?.title, ...(form?.structure?.present?.nav ? { navigation: 'main-nav' } : {}), properties, form: { buttons: [...buttons, { type: 'submit', label: 'Save' }] } },
		sections
	};
}

/* Toggles an attribute the rules own, never one the schema or the app set. */
function flag(node, name, on) {
	if (!node) return;
	const mark = `data-rules-${name}`;
	if (on) {
		if (!node.hasAttribute(name)) {
			node.setAttribute(name, '');
			node.setAttribute(mark, '');
		}
	} else if (node.hasAttribute(mark)) {
		node.removeAttribute(name);
		node.removeAttribute(mark);
	}
}

const localDate = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const localNow = date => `${localDate(date)}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

/* The rows of a list as data-entry holds them, counted as the engine counts them: removed and wholly empty rows left out. */
const rowPositions = rows => (Array.isArray(rows) ? rows.map((row, index) => ({ row, index }))
	.filter(({ row }) => row && row._remove !== true && Object.values(row).some(value => value !== '' && value !== null && value !== undefined))
	.map(({ index }) => index) : []);

export class EntryRules {
	constructor(entry, engine, { form, rules, sections }) {
		this.entry = entry;
		this.engine = engine;
		this.form = form;
		this.rules = rules;
		this.sections = sections;
		this.marked = new Set();
		this.state = null;
	}

	input() {
		const date = new Date();
		const { entry } = this;
		return {
			values: entry.instance.data ?? {},
			context: entry.context ?? {},
			lookups: entry.instance.lookup ?? {},
			today: localDate(date),
			now: localNow(date),
			functions: entry.functions ?? {}
		};
	}

	control(path) {
		const found = this.entry.form.elements.namedItem(path);
		return found instanceof Element ? found : null;
	}

	section(step) {
		const key = this.sections[step];
		return key ? this.entry.form.querySelector(`#section_${CSS.escape(key)}`) : null;
	}

	/* Where a field is drawn: its row, or the fieldset of a list or an object. */
	place(id, property) {
		if (property?.type === 'list') return this.entry.form.querySelector(`#section_${CSS.escape(id)}`) ?? this.entry.form.querySelector(`[name="${CSS.escape(id)}"]`);
		if (property?.type === 'object') return this.entry.form.querySelector(`[name^="${CSS.escape(id)}."]`)?.closest('fieldset, [part~="row"]') ?? null;
		const control = this.control(id);
		return control?.closest('[part~="row"]') ?? control;
	}

	write(path, value) {
		setObjectByPath(this.entry.instance.data, path, value);
		const control = this.control(path);
		const shows = control && (typeof value === 'number' ? Number(control.value) === value && control.value !== '' : control.value === String(value ?? ''));
		if (control && control.type !== 'checkbox' && !shows) control.value = value ?? '';
		else if (control?.type === 'checkbox') control.checked = value === true;
	}

	apply() {
		const { entry, engine } = this;
		const state = engine.evaluate(this.form, this.rules, this.input());
		this.state = state;
		const properties = this.form.properties ?? {};

		for (const [id, field] of Object.entries(state.fields)) {
			const property = properties[id];
			const place = this.place(id, property);
			flag(place, 'hidden', !field.visible);
			flag(place, 'inert', field.locked || !field.enabled);
			if (place) place.toggleAttribute('data-locked', field.locked);
			const control = this.control(id);
			if (control && (PLAIN.includes(property?.type) || property?.type === 'select')) flag(control, 'required', field.required);
			if (control?.tagName === 'SELECT' && Array.isArray(field.options)) {
				for (const option of control.options) {
					if (option.value === '' || option.value === '-1') continue;
					flag(option, 'disabled', !field.options.some(value => String(value) === option.value));
				}
			}
			const calculated = typeof property?.from === 'string' && property.from.startsWith('vars.');
			if ((calculated || state.explain[`${id}.value`]) && Object.hasOwn(state.values, id)) this.write(id, state.values[id]);
		}
		/* A section follows its step, and is locked when every field on it is. */
		for (const step of state.steps) {
			const node = this.section(step.id);
			flag(node, 'hidden', !step.visible);
			const fields = step.fields.filter(id => state.fields[id]);
			flag(node, 'inert', fields.length > 0 && fields.every(id => state.fields[id].locked));
		}
		/* Cells a row rule set or locked. */
		for (const [list, rows] of Object.entries(state.rows ?? {})) {
			const positions = rowPositions(getObjectByPath(entry.instance.data, list));
			rows.forEach((cells, at) => Object.entries(cells).forEach(([item, cell]) => {
				const path = `${list}[${positions[at]}].${item}`;
				const place = this.control(path)?.closest('[part~="row"]') ?? this.control(path);
				flag(place, 'hidden', !cell.visible);
				flag(place, 'inert', cell.locked || !cell.enabled);
				const set = state.explain[`${list}[${at}].${item}.value`];
				const value = state.values[list]?.[at]?.[item];
				if (set && value !== undefined) this.write(path, value);
			}));
		}
		/* Messages from rules (invalid) on the controls they name; the browser checks the rest itself. */
		this.marked.forEach(control => control.setCustomValidity(''));
		this.marked.clear();
		for (const issue of state.issues.filter(issue => issue.rule && issue.level !== 'warning')) {
			let path = issue.field;
			if (issue.row !== undefined) path = `${issue.field}[${rowPositions(getObjectByPath(entry.instance.data, issue.field))[issue.row]}].${issue.item}`;
			else if (issue.item) path = `${issue.field}.${issue.item}`;
			const control = this.control(path);
			if (!control) continue;
			control.setCustomValidity(issue.message ?? issue.code);
			this.marked.add(control);
		}
		entry.syncNavigation?.();
		entry.dispatchEvent(new CustomEvent('de:rules', { bubbles: true, composed: true, detail: { state } }));
		return state;
	}

	/* A command from the rule set: every field of the form takes its new value; keys the form does not know stay. */
	command(name) {
		const result = this.engine.runCommand(this.form, this.rules, name, this.input());
		const data = this.entry.instance.data;
		for (const [id, property] of Object.entries(this.form.properties ?? {})) {
			if (!result.changed.includes(id)) continue;
			data[id] = Object.hasOwn(result.values, id) ? result.values[id] : property.type === 'list' ? [] : null;
		}
		return result;
	}
}

/* Reads the documents and returns the connected rules. `schema` is data-entry's own; `form` a form definition. */
export async function connectRules(entry, { rules, form, schema, engine }) {
	const module = engine ?? await loadEngine(entry.getAttribute('engine') ?? undefined);
	if (form) {
		const converted = formToSchema(form, rules);
		const definition = form.fields && form.model ? { ...form.fields, id: form.id } : form;
		return { rules: new EntryRules(entry, module, { form: { ...definition, record: true }, rules, sections: converted.sections }), schema: schema ?? converted.schema };
	}
	const converted = schemaToForm(schema, rules?.form);
	/* Each command the schema's buttons do not name yet gets a button of its own, before Save. */
	const buttons = schema?.form?.buttons ?? [];
	const named = new Set(buttons.map(button => button.command).filter(Boolean));
	const added = Object.entries(rules?.commands ?? {}).filter(([name]) => !named.has(name)).map(([name, command]) => ({ label: command.title ?? name, command: name }));
	const withButtons = added.length ? { ...schema, form: { ...(schema.form ?? {}), buttons: [...added, ...buttons] } } : schema;
	return { rules: new EntryRules(entry, module, { form: converted.form, rules, sections: converted.sections }), schema: withButtons };
}
