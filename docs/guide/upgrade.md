---
description: "Move a NewsHub 1.2 site to the final release supporting October CMS 3."
---

# Upgrading to 1.3

Start with a staging copy of the database, media, parent theme and child overrides. Save the previous dependency lock file. You will want the whole set if you need to roll back.

## Check the foundations

- Move October CMS 2 sites to a [supported CMS and plugin combination](./start.md) first. NewsHub 2 will require October CMS 4.
- Update BlogHub to 1.5.x and review its [upgrade notes](https://docs.rat.md/bloghub-plugin/guide/upgrade.html).
- Review [optional plugin versions](./plugins.md). Replace old User and SmallGDPR installations before enabling their new layouts.

## Compare your overrides

1. Compare child header, footer and layout files with the new parent. Colour mode now lives on `html[data-bs-theme]`. Saved switch settings can override the new default.
2. Replace custom Keen Slider markup and scripts with the [Embla slider](../builder/slider.md). The Bootstrap carousel remains available.
3. Review sidebar widgets for each page type. Check a static page with nested elements before saving changes to the rest.
4. Rebuild custom assets with [Vite](./development.md). Check the menu, search, a translated page, an article and the RSS feed on staging.

## Check child menus and translations

Compare the child’s `theme.yaml` translation map with the parent if it still
references `config/lang.yaml`. Keep your own translations. Check the footer
credit separately if you saved an older Bootstrap version.

For customised menus, compare the item codes in `meta/menus` with the new
parent. The `nh-` codes control visibility for optional plugins, the sample
archives and the sitemap. Keep your own destinations independent by removing
the corresponding demo code. Point the 500 example at `error-preview` and
leave the CMS error page in place.

## Migrate saved settings

- Replace `sticky_header` with the **Sticky** choice under **Header Position**.
- Move the old `footer-menu-1` and `footer-menu-2` links into groups under
  `footer-menu`. Check the [menu positions](../reference/design.md#menu-positions).
- Review old RainLab.BlogVideoExtension overrides. NewsHub no longer ships
  this integration. For an external player, try [Double click](../builder/doubleclick.md).
- Check old translation keys against the [JSON and YAML catalogues](./localisation.md).
  Verify the active child on each site, including the German article URL.
- Replace standalone Rollup steps with the Vite build. Deploy imported chunks
  with the entry module. If the upgrade fails, restore the matching database,
  media, theme and dependency versions together.

Skip the demo importer during an upgrade. It is intended for sample content. Review the [release history](../changelog/overview.md) for removals.
