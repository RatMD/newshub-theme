---
description: Choose a language picker, translate interface text and test localised article routes in a child theme.
---

# Languages and multisite

Start by deciding what a reader is switching. Two regional editions might
both use English. A language label alone would make that a rather difficult
choice.

## Choose a picker

1. Configure the sites in October CMS, including their locales, public
   URLs and enabled state. For translated content, check that RainLab.Translate
   2.x is active.
2. Under **Site Theme → Preferences**, enable **Prefer SitePicker** to use
   October's sites when both pickers are available. Choose site names for
   regional editions or locale names for languages.
3. Under **Layout**, enable the picker in the header or footer. Start with
   a dropdown. Use a switch for exactly two languages. Site names and longer
   lists fall back to a dropdown when switch mode is selected.
4. Test from an article and a static page, including the return journey.

## Find the right translation

| Source in the parent | Purpose | Example |
| --- | --- | --- |
| `lang/en/lang.php` and `lang/de/lang.php` | Theme editor labels and help | `theme.ratmd-newshub::lang.custom_meta.tab` |
| `lang/en.json` and `lang/de.json` | Frontend keys resolved through `trans` | `newshub.alt.close` |
| `lang/en.yaml` and `lang/de.yaml` | Theme messages mapped under `translate` in `theme.yaml` | `alt.close` |
| CMS page `[viewBag]` | Localised page title and URL | `localeUrl[de]` |
| RainLab.Pages and Blog editors | Publication content | Static page, menu item or article |

The PHP label, JSON key and YAML key are distinct. Follow the lookup in
the partial you are changing. For example, `{{ 'newshub.alt.close'|trans }}`
uses the full key. Changing the editor label will leave the button alone.

## Add a French edition

Create a French site with the intended path or hostname. Translate a single
static page and its menu entry in RainLab.Pages. Give it a unique URL.
Translate one published post and check its slug and category in both editions.

For a new label in your own child partial, use a project-specific key.
Merge the following into the child's `lang/fr.json` and add the equivalent
entry to `lang/en.json` for the default language.

```json
{
    "weekend.read_on": "Lire la suite"
}
```

```twig
<a href="{{ post.url }}">{{ 'weekend.read_on'|trans }}</a>
```

When maintaining a translated copy of the theme, provide the matching PHP
labels and JSON messages. For the YAML catalogue, map the locale to its
file under `translate` as the parent does for `en-gb` and `de-at`. Do not edit
the installed parent to change one sentence.

## Check the route

NewsHub's `pages/blog/post.htm` uses `/magazine/post/:slug` and a German
`localeUrl[de]` of `/magazin/beitrag/:slug`. Preserve `:slug` when adding a
localised route in the child. A translated title does not create that route.
Test pagination, one category, the language picker and a shared article URL
in a fresh browser session. See [Troubleshooting](./troubleshooting.md)
if the reader lands back on the homepage.
