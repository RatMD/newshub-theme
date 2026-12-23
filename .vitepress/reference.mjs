import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

/**
 * @typedef {{ field: string, condition: string, action: string }} Trigger
 * @typedef {Object} Field
 * @property {string} [type]
 * @property {string} [label]
 * @property {string} [tab]
 * @property {string} [comment]
 * @property {string} [commentAbove]
 * @property {Record<string, string>} [options]
 * @property {Trigger} [trigger]
 * @property {unknown} [default]
 * @property {{ fields: Record<string, Field> }} [form]
 */

/** @typedef {{ name: string, description: string, fields: Record<string, Field> }} Widget */

// Read the same definitions October uses, including nested repeater fields.
// No PHP, database or CMS installation is required on GitHub Pages.
/**
 * Read a theme file from the project root.
 * @param {string} file
 * @returns {string} UTF-8 source.
 */
function read(file) {
    return readFileSync(file, 'utf8');
}

/**
 * Parse a theme configuration file.
 * @param {string} name Path relative to config, without the extension.
 * @returns {unknown} Parsed YAML.
 */
function schema(name) {
    return parse(read('config/' + name + '.yaml'));
}

const labels = new Map();
for (const match of read('lang/en/lang.php').matchAll(
    /^\s*(['"])(.*?)\1\s*=>\s*(['"])(.*?)\3,?\s*$/gm,
)) {
    labels.set(match[2], match[4].replace(/\\(['"])/g, '$1'));
}

/**
 * Resolve an English label and escape Markdown table delimiters.
 * @param {unknown} value
 * @returns {string} Table cell text.
 */
function label(value) {
    const key = String(value).replace(/^theme\.ratmd-newshub::lang\./, '');
    if (key !== String(value) && !labels.has(key)) throw Error('Missing English label for ' + key);
    const text = labels.get(key) ?? key;
    return text
        .replace(/<[^>]+>/g, '')
        .replaceAll('|', '\\|')
        .replaceAll('\n', ' ');
}

/**
 * Format a field name or default as inline code.
 * @param {string} value
 * @returns {string} Markdown code span.
 */
function code(value) {
    return '\x60' + value + '\x60';
}

const options = /** @type {{ tabs: { fields: Record<string, Field> } }} */ (schema('options'));
const settings = options.tabs.fields;
const elements = /** @type {Record<string, { fields: Record<string, Field> }>} */ (schema('builder'));
/** @type {Map<string, Widget & { areas: string[] }>} */
const widgets = new Map();
for (const area of ['homepage', 'archive', 'page', 'post']) {
    const catalogue = /** @type {Record<string, Widget>} */ (schema('sidebars/' + area));
    for (const [id, widget] of Object.entries(catalogue)) {
        const existing = widgets.get(id);
        if (existing) {
            existing.areas.push(area);
        } else {
            widgets.set(id, { ...widget, areas: [area] });
        }
    }
}

/**
 * Group theme settings by their editor section.
 * @param {[string, Field][]} fields
 * @returns {string} Markdown headings and tables.
 */
function optionTable(fields) {
    /** @type {{ title: string, fields: Record<string, Field> }[]} */
    const sections = [];
    for (const [key, field] of fields) {
        if (field.type === 'section') {
            sections.push({ title: label(field.label), fields: {} });
        } else if (field.type !== 'hint') {
            const section = sections.at(-1);
            if (!section) throw new Error('Missing section for ' + key);
            section.fields[key] = field;
        }
    }
    return sections
        .map((section) => '### ' + section.title + '\n\n' + table(section.fields, true))
        .join('\n\n');
}

/**
 * Describe when a control becomes visible or editable.
 * @param {Trigger} trigger
 * @returns {string} A condition for the choices column.
 */
function dependency(trigger) {
    const { field, condition, action } = trigger;
    const source = settings[field];
    const value = condition.match(/^value\[(.*)\]$/)?.[1];
    const match = value ? ' is ' + label(source.options?.[value] ?? value) : ' is on';
    return (
        '<br>' +
        (action === 'enable' ? 'Enabled' : 'Shown') +
        ' when ' +
        label(source.label) +
        match +
        '.'
    );
}

/**
 * Render fields and any nested repeater controls.
 * @param {Record<string, Field>} fields
 * @param {boolean} [options] Resolve triggers against theme settings.
 * @param {boolean} [descriptions] Include widget help text.
 * @returns {string} Markdown tables.
 */
function table(fields, options = false, descriptions = false) {
    const rows = ['| Field | Choices or control | Default |', '| --- | --- | --- |'];
    const nested = [];
    for (const [key, field] of Object.entries(fields)) {
        if (['section', 'hint', 'ruler'].includes(field.type ?? '')) continue;
        const help = options || descriptions ? label(field.comment || field.commentAbove || '') : '';
        const name = label(field.label || key);
        const choices =
            field.options && typeof field.options === 'object'
                ? Object.entries(field.options)
                      .map(([id, value]) => label(value) + ' (' + code(id) + ')')
                      .join(', ')
                : field.type || 'text';
        const condition =
            options && field.trigger
                ? dependency(field.trigger)
                : field.trigger
                  ? '<br>' +
                    field.trigger.action +
                    ' when ' +
                    code(field.trigger.field) +
                    ' ' +
                    code(field.trigger.condition)
                  : '';
        const initial =
            field.default == null || field.default === ''
                ? '—'
                : String(field.default)
                      .trim()
                      .split(/\r?\n/)
                      .map((line) => code(label(line)))
                      .join('<br>');
        rows.push(
            '| ' +
                name +
                '<br>' +
                code(key) +
                (help ? '<br>' + help : '') +
                ' | ' +
                choices +
                condition +
                ' | ' +
                initial +
                ' |',
        );
        if (field.form?.fields)
            nested.push('**' + name + ' · item fields**\n\n' + table(field.form.fields));
    }
    return [rows.join('\n'), ...nested].join('\n\n');
}

/**
 * Replace a documentation marker with the corresponding field tables.
 * @param {string} _ Original marker.
 * @param {string} kind
 * @param {string} id
 * @returns {string} Generated Markdown.
 */
function reference(_, kind, id) {
    if (kind === 'options') {
        const fields = Object.entries(settings).filter(([, field]) => field.tab?.endsWith('.' + id));
        if (!fields.length) throw Error('Unknown theme tab ' + id);
        return optionTable(fields);
    }
    if (kind === 'widgets') {
        return Array.from(
            widgets,
            ([key, widget]) =>
                '### ' +
                label(widget.name) +
                '\n\n' +
                label(widget.description) +
                '\n\n' +
                code(key) +
                ' · ' +
                widget.areas.join(', ') +
                '\n\n' +
                table(widget.fields, false, true),
        ).join('\n\n');
    }
    return table(elements[id].fields);
}

/**
 * Expand field markers before Markdown normalisation.
 * @param {import('vitepress').MarkdownRenderer} md
 */
export function installReference(md) {
    md.core.ruler.before('normalize', 'newshub-fields', (state) => {
        state.src = state.src.replace(/^<!-- (options|element|widgets)(?: (\w+))? -->$/gm, reference);
    });
}
