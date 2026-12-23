---
description: Trace missing demo articles, untranslated labels, broken assets and unexpected error pages.
---

# Troubleshooting

## The theme installs but a page is blank

Check the first exception in the October event log. Compare `php artisan plugin:list`
with the [compatibility table](./start.md). Confirm the active child points
to the installed parent. If only one page fails, check its components
against the [optional plugin list](./plugins.md).

## The sample issue is missing

The seed belongs to the directory containing `seeds/data.yaml`. Check the
parent directory name before running the [sample import](./installation.md#try-a-sample-issue).
Check BlogHub is installed and the bundled `seeds/media` files are present.
Existing slugs are skipped. To see edits to an imported article, update the
post in Blog rather than repeating the import. Check publication dates and
the hero's selected category if the post appears in Blog but not on the front page.

## A saved option or translation seems to disappear

Check the active site, child and database together. After a database switch,
a cached theme ID can refer to an old record. Back up the current settings
and clear the affected cache before reopening the form. If the editor shows
a translation key, check the parent name and [translation source](./localisation.md).
If only one route fails, compare the locale's URL and slug parameters.

## The page has no styling or the slider stands still

Inspect the network panel for missing CSS, the main JavaScript module and
its imported chunks. In development, check whether `assets/.hot` references
a running Vite server. In production deploy the complete [asset build](./development.md).
If all slides fit on screen, try a narrower window before debugging the controls.

## The wrong contact form opens

`/contact` is the legacy example. Check the link against the
[contact form table](./plugins.md#contact-forms) and the URL in the
translated static page.

## Check a GitHub installation

When testing a branch with `--from` and `--want=dev-master`, compare each
package’s reference in `composer.lock` with the commit on GitHub. Composer
can resolve the same branch name from an earlier repository. If the
references differ, check [repository priorities](https://getcomposer.org/doc/articles/repository-priorities.md)
before changing the project. On a development copy, you can exclude
`ratmd/newshub-theme` and `ratmd/bloghub-plugin` from the gateway repository
when both GitHub repositories are configured. Leave normal Marketplace
installs alone.

## Check the fallback pages

Open **Pages → Specials** to preview `/404`, `/preview/500` and `/maintenance`.
The 404 page keeps the main navigation. The other two share the compact
`status` layout with your logo, social links and copyright text.

The preview renders the design with HTTP 200. October reserves `/error` and can return a 404 there when debugging is off.

Try a missing URL and check for HTTP 404. Test the error handler on staging
with debugging off. For a maintenance rehearsal, select **Maintenance Mode**
as the CMS maintenance page and check a normal article URL as a guest.
October should return HTTP 503. **Reload page** retries that same address.
Opening the preview alone leaves your site online.

## Report a reproducible issue

Search [NewsHub issues](https://github.com/RatMD/newshub-theme/issues).
Include the theme version, CMS and plugin versions, active locale, relevant
child overrides and the smallest sequence that reproduces the problem.
For a problem that also occurs with BlogHub in a plain layout, use
[BlogHub issues](https://github.com/RatMD/bloghub-plugin/issues).
Remove credentials and personal information from screenshots and logs.
