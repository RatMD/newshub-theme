---
description: "Set the identity of your magazine, choose a date format and switch between sites."
---

# Site and language

Open **Site Theme** for the active theme. Each table below follows a backend tab. The small names are keys you can read in Twig, for example `this.theme.site_name`. A dash means the schema supplies no explicit default. Existing values win over defaults.

## General

Enter the publication name and a short slogan. Upload the standard logo first, then an inverted version for dark backgrounds. Check both the header and footer. A black logo on a black masthead is very minimalist indeed.

Enable jQuery only for scripts that require it. The extras switch includes the October AJAX framework extras and their stylesheet. Test any forms after changing it.

<!-- options general -->

## Preferences

The slogan appears in the footer. The header and footer use the site name until you upload a logo.

Use the long date format on articles and the short one where space is tight. For a British date try `d M Y` and check a December article.

When both pickers are available, **Prefer SitePicker** selects the CMS site picker over the RainLab locale picker. Use site names for regional editions and locale names for languages. Try a switch for two choices or a dropdown for a longer list. Enable the picker in the [header or footer](./design.md).

<!-- options preferences -->

The switch needs exactly two choices. Site names and longer lists use a dropdown instead. With only one site or language the picker stays hidden.

## Translating a page

Set up the target sites or locales first. Give each translated static page a distinct URL within its locale. Check the language switch from the article itself. A link that always returns to the homepage is a rather short tour.

See [Languages and multisite](../guide/localisation.md) for the file map and a French edition example.
