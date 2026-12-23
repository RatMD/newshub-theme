---
description: "Build the frontend with Vite and keep child-theme overrides easy to review."
---

# Theme development

Use the prebuilt assets for a standard installation. For source changes use Node.js 24 and run these commands in the theme repository.

```sh
npm ci
npm run typecheck
npm run build
```

The entry point is `resources/theme.ts`. It imports the Sass entry and initialises components. The production files live under `assets/`. Deploy the manifest, CSS and all JavaScript chunks together. The main module imports its neighbours.

## Work locally

Run `npm run dev` for hot reloading on port 5144. The layouts look for `assets/.hot` in the parent when the application is outside production. Use `npm run watch` for repeated builds without the development server.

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
