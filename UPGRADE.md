# Upgrading to NewsHub 1.3

[Upgrade guide](https://docs.rat.md/newshub-theme/guide/upgrade.html) ·
[Release history](https://docs.rat.md/newshub-theme/changelog/overview.html) ·
[Live demo](https://themes.rat.md/newshub)

NewsHub 1.3 is the final release series for OCv3. NewsHub 2 will require OCv4. Test this update on a
staging copy first.

## Before updating the parent

Back up the database, media, parent theme, child overrides and dependency lock files together.
Record the current theme and enabled plugins. Move edits made directly in the parent into a
[child theme](https://docs.rat.md/newshub-theme/guide/child-themes.html).

Use OCv3.7 or OCv4.2+ within OCv4. Stay on RainLab.Blog 1.x and RainLab.Pages 2.x on OCv3. Blog 2.x
requires OCv4.2+ for this theme. Pages 3.x requires OCv4.4+. Check RainLab.Translate 2.x,
RainLab.Sitemap 1.x and [BlogHub 1.5](https://docs.rat.md/bloghub-plugin/guide/upgrade.html).

Update the dependencies and parent through your normal October CMS workflow. Keep the child active.
Skip the demo import on an existing publication.

## Review copied files and settings

- Compare child layouts, header and footer with the new parent. Header and footer controls now live
  under **Layout**. Replace `sticky_header` with the **Sticky** header position.
- Group footer links in `footer-menu`. Review older `footer-menu-1` and `footer-menu-2` entries
  before moving them.
- Check `html[data-bs-theme]` and the saved colour preference. Test a fresh browser as well as a
  returning visitor.
- Replace Keen Slider overrides with Embla markup. Bootstrap carousels remain available. Retire
  RainLab.BlogVideoExtension overrides.
- Review your sidebar positions and nested Page Builder items. Save one test page before editing the
  rest.
- Compare translated routes and JSON keys. Keep legacy YAML messages while older partials still use
  them.
- If you maintain frontend sources, replace the separate Rollup steps with
  [the Vite build](https://docs.rat.md/newshub-theme/guide/development.html). Deploy all generated
  chunks together.

## Review optional integrations

Use RainLab.User 3.x for accounts and RainLab.Forum 2.x for discussions. Review account and password
reset links. SmallGDPR 1.x and SmallContactForm versions before 1.70 are no longer supported. For
new forms choose SmallContactForm instead of MagicForms. Check
[the supplied routes](https://docs.rat.md/newshub-theme/guide/plugins.html) before updating menus.

## Before going live

Test the homepage, an older article, comments, a translated static page, search pagination, the RSS
feed and a contact submission. Verify the sitemap and error pages while signed out. If you need to
roll back, restore the matching theme, dependencies, media and database together.

See [Troubleshooting](https://docs.rat.md/newshub-theme/guide/troubleshooting.html) or
[GitHub issues](https://github.com/RatMD/newshub-theme/issues) if a problem persists.
