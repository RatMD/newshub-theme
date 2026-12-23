---
description: "Control the document head, verification tags, icons and custom markup."
---

# Metadata and snippets

## Meta

Choose which tags NewsHub should emit. If a separate SEO plugin owns a tag, inspect the rendered head and remove duplicates. The base tag changes how the browser resolves relative links. Test links on a nested article before enabling it.

### Search and sharing

Set a title and description on each CMS or static page. Articles use the headline
and excerpt. The canonical URL keeps the page number in the path and drops query
parameters. If query parameters identify distinct content on your site, disable
canonical links and let your SEO plugin generate them.

With robots directives enabled, account, password recovery, search and error pages
default to `noindex,follow`. An explicit page directive takes precedence.
Disable social previews or article data if another extension already supplies them.

RainLab.Blog serves the RSS feed at `/feed`. Switching off RSS
discovery removes the head link only. In RainLab.Sitemap create a definition for
the active theme, add public pages, all posts and categories, then check
`/sitemap.xml` on the intended domain. The footer link appears once a non-empty definition exists for the active theme, including a child theme.

### Paths and tokens

Enable the relevant icon and provide a path to its file. Check the icon, touch icon and manifest URLs directly on the published domain. Use the verification token supplied by each service in its own field. Check the generated meta element on the homepage.

<!-- options meta -->

## Snippets

Use the head slot for metadata, the opening body slot for markup that needs to appear first and the closing slot for scripts that can wait for the page. These fields render raw markup. Restrict editing to trusted administrators and keep private keys out of the HTML.

For scripts that depend on consent, use [SmallGDPR](../guide/plugins.md#cookie-preferences) and test with a fresh browser profile.

<!-- options snippets -->
