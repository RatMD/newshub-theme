NewsHub / Changelog
===================

## Version 1.3.0 (Unreleased)
- Info: Last 1.x release and last to support October CMS 3. NewsHub 2.0 requires CMS 4.
- Info: Use BlogHub 1.5, Translate 2.x and Sitemap 1.x. CMS 3.7 needs Blog 1.x and Pages 2.x.
- Add: Support CMS 4.2+ with Blog 1.x or 2.x and Pages 2.x. Pages 3.x needs CMS 4.4+.
- Add: Seed posts, images and layouts via `theme:seed ratmd-newshub`. Skip existing slugs.
- Add: Publish the magazine RSS feed at `/feed`.
- Add: Show site or language names in a dropdown, modal or switch.
- Add: Configure head and body snippets, site verification tags and page metadata.
- Add: Include favicons, a web app manifest and size and color options for Bootstrap icons.
- Add: Configure header position, hero slider controls, indicators and homepage notices.
- Add: Show categories, featured tags, share links and related or random posts.
- Add: Configure archive sidebars and add Blog Comments, Image and Related Posts widgets.
- Add: Use RainLab.User 3.x for signup, login, account settings and password recovery.
- Add: Show channels, topics and members with RainLab.Forum 2.x and RainLab.User 3.x.
- Add: Support JanVince.SmallContactForm 1.x from 1.70 and JanVince.SmallGDPR 2.x.
- Add: Support BlakeJones.MagicForms 1.6.x (deprecated). Prefer SmallContactForm.
- Update: Use BlogHub 1.5 for authors, post metadata, navigation and recommendations.
- Update: Group header and footer settings under Layout and share layout partials.
- Update: Share page builder controls for titles, layout, IDs, classes and spacing.
- Update: Group sidebar widgets in repeaters and show author avatars.
- Update: Use Bootstrap 5.3.9, Icons 1.13.2 and `@rat.md/bs-lightbox`.
- Update: Replace Keen Slider with Embla Carousel 8.6 on the homepage and in the page builder.
- Update: Refresh navigation, search, modals and offcanvas panels for light and dark modes.
- Update: Use Vite 8 with ES modules, vendor chunks and TypeScript checks.
- Update: Use namespaced English and German JSON translations. Keep YAML for older partials.
- Fix: Enable the Bootstrap color switch by default and remember the selected mode.
- Fix: Align article content with its title and handle empty page builder headings.
- Fix: Restore slider demo images and German translations for footer settings.
- Fix: Load parent theme assets, version details and Vite paths in child themes.
- Fix: Set the HTML language from the locale. Correct translations, links and demo credits.
- Fix: Handle missing authors, featured images and undefined variables in strict mode.
- Fix: Restore static page anchors and free up space when the sidebar is hidden.
- Fix: Keep quote classes, remove an extra Double Click wrapper and isolate callout styles.
- Fix: Show the hero slider before JavaScript loads and correct category links.
- Fix: Load maintenance page snippets and prevent overflow on forum channel pages.
- Fix: Register AJAX handlers early and handle missing contact and cookie plugins.
- Remove: Drop support for October CMS 2 and RainLab.BlogVideoExtension.
- Remove: Replace `sticky_header` with the Sticky option under Header Position.
- Remove: Retire separate Rollup scripts and both sample footer menus.

## Version 1.2.2 (Stable)
- Fix: Errors in production context related to the Page object.

## Version 1.2.1 (Stable)
- Update: Meta tags.
- Update: Bootstrap package to v5.2.1.
- Update: Keen Slider package to v6.8.0.
- Update: `@rollup/plugin-bode-resolve` dev package to v14.1.0.
- Update: `sass` dev package to v1.54.9.

## Version 1.2.0 (Stable)
- Add: Alegreya Sans Medium font (weight 500).
- Add: Support for the RainLab.BlogVideoExtension plugin.
- Add: Additional navigation header style with extra action buttons.
- Add: Search and User buttons on the extended header style.
- Add: New search archive and blog page based on `[blogPosts]`.
- Add: Theme option to embed the jQuery framework for OctoberCMS v3+.
- Add: Theme option to embed OctoberCMS “Framework Extras” dependencies.
- Add: Theme option to configure the number of posts shown in the hero slider.
- Add: Theme option to show a comment counter badge above thumbnails.
- Add: Theme option to add a site slogan displayed in the footer.
- Add: Theme options for favicon, vector icon, apple touch icon and webmanifest meta tags.
- Add: Theme options for the meta generator tag.
- Add: New accordion stylings including alternative, no-icon, left-aligned icon and a clean design.
- Add: New `columns-2` styling for main nav items on the main menu (see Page Builder menu on demo site).
- Add: New `footer-menu` position supporting up to 3 header + menu-link items.
- Add: New `meta-menu` position for the advanced header style.
- Add: New Sidebar widget `Text` for displaying custom text.
- Add: New Sidebar widget `HTML` for displaying custom HTML.
- Update: Development dependencies.
- Update: Stylesheet and JavaScript loading order.
- Update: Alert stylings, re-added border radius.
- Update: Moved macros to the new `page/macro.htm` partial.
- Update: Keen Slider initialization script and stylings.
- Update: Use `ocJSON` (OctoberCMS v2) or `oc.parseJSON` (OctoberCMS v3) when available.
- Update: `footer-menu-1` and `footer-menu-2` are deprecated and used as fallback when `footer-menu` is missing or empty.
- Update: Moved Color and Language menu to the actions section of the extended header style.
- Update: Header stylings and template.
- Update: Numerous minor changes across the codebase and stylings.
- Remove: Demonstration content.
- Fix: Theme option for configuring the hero slider category now works.
- Fix: Last menu item not fully visible on mobile devices.
- Fix: Responsive layout of the double-click solution on small screens.
- Fix: Responsive layout of navbars on small screens.
- Fix: Framework Extras and Bootstrap JS functionalities.

## Version 1.1.2 (Stable)
- Add: Weekly Archive page (provided by RatMD.BlogHub v1.3.0).
- Update: RatMD.BlogHub v1.3.0 compatibility.
- Fix: Prevent meta details when no user is assigned to a post.
- Fix: Add jQuery dependency for OctoberCMS v2.

## Version 1.1.1 (Stable)
- Update: Use OctoberCMS VS Code syntax.
- Fix: Prefer Socials folder icons before Bootstrap Icons.
- Fix: Wrong condition on the author archive page.

## Version 1.1.0 (Stable)
- Add: Configurable sidebar widgets for home, page and post CMS pages.
- Add: Article List widget for all sidebars.
- Add: Category List widget for all sidebars.
- Add: Tag List widget for all sidebars.
- Add: Author List widget for all sidebars.
- Add: Static Menu widget for all sidebars.
- Add: Current Author widget for post sidebars.
- Add: Current Categories widget for post sidebars.
- Add: Current Tags widget for post sidebars.
- Add: Next | Previous Posts widget for post sidebars.
- Add: Table of Contents widget for page sidebars.
- Fix: Table of Contents generator skipped the last header element.
- Fix: Missing dark header settings on static page layouts.

## Version 1.0.1 (Stable)
- Update: Added dark highlight.js stylings for `pre` and `code` elements.
- Fix: Form stylings under the dark color scheme.
- Fix: Background color on the full-width page layout.
- Fix: Callout color variables in dark mode.
- Fix: Example component styling and dark border color.
- Fix: Navbar positioning below the hero slider when header is not set to "sticky".

## Version 1.0.0 (Stable)
- Initial release.
