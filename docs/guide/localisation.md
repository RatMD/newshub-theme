---
description: Choose a language picker, translate interface text and test localised article routes in a child theme.
---

# Languages and multisite

Start by deciding what a reader is switching. Two regional editions might
both use English. A language label alone would make that a rather difficult
choice.

For *Save Point*, imagine a British and an Irish edition, both in English.
Use site names so readers can find local gaming events. For a
single magazine available in English and French, language names are clearer.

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

[![Language and site picker settings with Prefer SitePicker, Languages and Dropdown selected](/cookbook/panel-preferences.png)](/cookbook/panel-preferences.png)

*Site Theme → Preferences controls which picker to use. Its position is set separately under Layout.*

[![Site picker open on the Relay Shift review with Save Point and Save Point France](/cookbook/language.png)](/cookbook/language.png)

*After adding the French site, open the flag in the header. Check that both editions are listed before testing the translated URL.*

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
    "savepoint.read_on": "Lire la suite"
}
```

```twig
<a href="{{ post.url }}">{{ 'savepoint.read_on'|trans }}</a>
```

When maintaining a translated copy of the theme, provide the matching PHP
labels and JSON messages. For the YAML catalogue, map the locale to its
file under `translate` as the parent does for `en-gb` and `de-at`. Do not edit
the installed parent to change one sentence.

## Add a localised article route

Copy `pages/blog/post.htm` into the [child theme](./child-themes.md) at the
same path. Add these lines to the existing `[viewBag]` section, before
`[blogPost]`. Keep the German entries and the component settings intact.

```ini
localeUrl[fr] = "/magazine/article/:slug"
localeTitle[fr] = "Article"
```

With a French locale of `fr` and an unchanged slug of `relay-shift-review`, the
article path becomes `/magazine/article/relay-shift-review` under the French site's
base URL. The page title here belongs to the CMS page. Translate the story
headline and body in the post editor.

## Check the route

NewsHub's `pages/blog/post.htm` uses `/magazine/post/:slug` and a German
`localeUrl[de]` of `/magazin/beitrag/:slug`. Preserve `:slug` when adding a
localised route in the child. A translated title does not create that route.
Test pagination, one category, the language picker and a shared article URL
in a fresh browser session. See [Troubleshooting](./troubleshooting.md)
if the reader lands back on the homepage.

## When only part of the page changes

| What you see | Where to look first |
| --- | --- |
| The picker changes site but the headline stays English | Open the post in the target locale and check its saved translation. |
| The headline changes but the URL still contains `/post/` | Compare the locale code with the key in `localeUrl[fr]` and check the active child. |
| A menu link sends you back to the English site | Check for a pasted absolute URL in the translated menu item. |
| A button displays `savepoint.read_on` | Check the exact JSON key and the active locale's language file. |

Start with a direct visit to the translated page. If that works, try the
picker and then the menu. This tells you which link needs attention.
