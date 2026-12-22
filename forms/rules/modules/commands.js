/**
 * runCommand(form, ruleSet, name, input) → { values, changed, matched }
 *
 * A command is what a button does to the answers: "New" that keeps a few fields, "Copy" that clears a few.
 * It is data in the rule set (`commands`), worked out with the same operators as a condition, and pure: the host
 * passes `now` and `today` in, and saves, renders or sends nothing itself.
 *
 *   "commands": {
 *     "new-product": {
 *       "title": "New",
 *       "start": "empty",
 *       "keep": ["product_type_id"],
 *       "set": { "release_date": { "var": "now" } },
 *       "cases": [{ "when": { "in": [{ "var": "values.product_type_id" }, [1, 2, 3, 5]] }, "keep": ["vendor"] }]
 *     }
 *   }
 *
 * `start` is "current" (the default: begin from the answers as they are) or "empty" (begin from nothing).
 * Then `keep` copies fields from the current answers, `clear` empties them and `set` writes the result of an
 * expression, in that order, first for the command itself and then for each case whose `when` holds.
 * Expressions read the answers before the command as `values.*`, with `vars.*`, `context.*`, `today` and `now`.
 */

import { apply, FUNCTIONS, truthy } from './logic.js';
import { normalizeForm, normalizeRuleSet } from './form.js';
import { evaluate } from './evaluate.js';

export const COMMAND_STARTS = ['current', 'empty'];

const copy = value => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
const list = value => (Array.isArray(value) ? value : value === undefined ? [] : [value]).filter(item => typeof item === 'string');

/* The steps of a command, in order: its own keep/clear/set, then each case that holds. */
export function commandParts(command) {
	return [{ keep: command?.keep, clear: command?.clear, set: command?.set }, ...(Array.isArray(command?.cases) ? command.cases : [])];
}

export function runCommand(formDefinition, ruleSetDocument, name, input = {}) {
	const ruleSet = normalizeRuleSet(ruleSetDocument);
	const command = ruleSet.commands?.[name];
	if (!command) throw new Error(`Unknown command "${name}"`);
	const form = normalizeForm(formDefinition);
	const current = input.values ?? {};
	const { vars } = evaluate(formDefinition, ruleSetDocument, input);
	const data = {
		values: current,
		vars,
		context: input.context ?? {},
		facts: input.facts ?? {},
		today: input.today ?? null,
		now: input.now ?? null,
		[FUNCTIONS]: input.functions ?? {}
	};
	const values = (command.start ?? 'current') === 'empty' ? {} : copy(current);
	const matched = [];
	commandParts(command).forEach((part, index) => {
		if (index > 0) {
			if (!truthy(apply(part.when ?? true, data))) return;
			matched.push(index - 1);
		}
		list(part.keep).forEach(id => {
			if (Object.hasOwn(current, id)) values[id] = copy(current[id]);
		});
		list(part.clear).forEach(id => {
			values[id] = form.fields.get(id)?.property?.type === 'list' ? [] : null;
		});
		Object.entries(part.set ?? {}).forEach(([id, expression]) => {
			values[id] = copy(apply(expression, data)) ?? null;
		});
	});
	const changed = [...new Set([...Object.keys(current), ...Object.keys(values)])]
		.filter(id => JSON.stringify(current[id] ?? null) !== JSON.stringify(values[id] ?? null));
	return { values, changed, matched };
}
