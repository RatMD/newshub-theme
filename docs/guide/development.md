---
description: "Build the frontend with Vite and keep child-theme overrides easy to review."
---

# Theme development

For a new footer style you only need a stylesheet in the child theme.
For a change to the bundled slider or shared Sass, work in a maintained
source checkout. Both approaches can live together.

## Style the credit in the child theme

Start with the [footer credit](./child-themes.md#make-a-small-override).
Create `assets/css/savepoint.css` inside the active child and add this rule.

```css
.savepoint-credit {
    margin-block: 0.75rem 0;
    padding-block-start: 0.75rem;
    border-block-start: 1px solid currentColor;
    font-size: 0.875rem;
}
```

Copy `partials/page/_meta.htm` from the parent to the same path in the
child if you have no override yet. Find `{% placeholder stylesheets %}`
and add this line immediately after it.

```twig
<link rel="stylesheet" href="{{ 'assets/css/savepoint.css'|theme }}">
```

The `theme` filter builds the asset URL. The rule puts a thin line above
the credit and uses the surrounding text colour, so it follows the footer
in light and dark mode. The rest of the footer keeps its original size.

Reload an article and inspect the credit. If the line is missing, look for
`savepoint.css` in the browser's Network panel. No request usually means the
link is missing from the rendered head. A 404 points to the asset path.
If the file loads, check the class on the paragraph.

## Build the shared frontend

Use Node.js 24 and run these commands from the theme source directory
containing `package.json` and `vite.config.ts`.

```sh
npm ci
npm run typecheck
npm run build
```

The entry point is `resources/theme.ts`. It imports the Sass entry and initialises components. The production files live under `assets/`. Deploy the manifest, CSS and all JavaScript chunks together. The main module imports its neighbours.

## Work locally

For a quick feedback loop, run `npm run dev` and keep the terminal open.
Visit your usual October CMS URL. Port 5144 serves the development assets,
while October renders the page. Outside production, the layout checks
`assets/.hot` in the parent to find Vite.

Use `npm run watch` if you prefer to rebuild files on disk and refresh
the browser yourself. If a page loses its styling after stopping Vite,
check whether the browser is still requesting files from port 5144.

## Override one thing at a time

Copy the relevant partial into the child at the same relative path. For example, start with `partials/page/hero-slider.htm` to change story selection. Keep the parent’s control partial and data attributes if you want to retain keyboard navigation and drag behaviour.

## Add a small frontend feature

In a maintained source checkout, put a TypeScript module in
`resources/components/` and import it from `resources/theme.ts`. Keep
initialisation safe on pages without the relevant element. For example,
place `<button type="button" data-print-issue>Print issue</button>` in a
child partial and add this module as `resources/components/print.ts`.

```ts
export default function initPrint(): void {
    document.querySelectorAll<HTMLButtonElement>('[data-print-issue]').forEach(button => {
        button.addEventListener('click', () => window.print());
    });
}
```

Import it with `import initPrint from './components/print'` and call
`initPrint()` alongside the other initialisers. For Sass, follow the
component imports in `resources/styles/theme.scss`. Keep changes in a
versioned source tree. For a small child-only change you can instead
load a separate stylesheet from a child override of `partials/page/_meta.htm`
and a module from `partials/page/_end.htm`. Preserve October's framework
and script tags.

## Extend a sidebar

To restyle a widget, copy its partial into the child at the same path.
For a new widget in a maintained theme source, add a group to the YAML
for the required position, for example `config/sidebars/post.yaml`.

```yaml
issue_note:
    name: Issue note
    description: Display a short editorial note.
    fields:
        note:
            label: Note
            type: textarea
```

Add `partials/sidebars/widgets/issue_note.htm`. The renderer uses the group
key as the file name and passes the saved item as `config`.

```twig
{% if config.note|default('') %}
    <aside class="border-start ps-3">{{ config.note|e }}</aside>
{% endif %}
```

Choose the Post position and add **Issue note**. Check the result on an
article. The parent options reference `#/ratmd-newshub/config/sidebars/post.yaml`
explicitly. A child partial alone does not register a new group. If you
maintain a separate options definition, point its groups at your own file.

## Deploy a build

Run the type check and production build. Publish `assets/manifest.json`,
`assets/css/newshub.min.css`, `assets/js/newshub.min.js` and all imported
chunks, fonts and images as one release. Keep the development hot file
out of the deployed bundle. Check a static page, a slider and an article
with the network panel open after updating any asset cache.

## Troubleshooting

If theme options report a missing record after switching databases, verify the active database and theme first. A cached theme ID can outlive its row. Back up settings and invalidate the affected theme cache before reopening the form.

For untranslated field labels, check the parent folder is `ratmd-newshub`. Configuration keys use `theme.ratmd-newshub::lang`. Frontend strings live in `lang/en.json` and `lang/de.json`.
