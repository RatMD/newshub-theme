NewsHub - Blog and Magazine Theme for OctoberCMS
================================================

**NewsHub** is a responsive OctoberCMS theme for blogs and online magazines. Its minimalist design 
pairs distinctive Alegreya Sans headlines with generous spacing and large photographs. A full-width 
slider puts lead stories in focus, while a three-column grid gives readers a quick look at the 
latest articles.

Built on Bootstrap 5, NewsHub lets you tailor each story to its subject. Open a photo essay with a 
large image, add a gallery to a travel journal or give a long read the full page. Choose your own 
colors and offer readers both light and dark modes.

Visit [themes.rat.md/newshub](https://themes.rat.md/newshub) for a live demonstration.

- [Source Code](https://github.com/RatMD/newshub-theme)
- [Documentation](https://docs.rat.md/newshub-theme) ([GitHub Pages Mirror](https://ratmd.github.io/newshub-theme/))
- [Demonstration](https://themes.rat.md/newshub)
- [OctoberCMS Marketplace](https://octobercms.com/theme/ratmd-newshub)

## Features

- Build pages with **18 content elements**, from accordions to galleries.
- Customize **light and dark modes**, colors, headers and navigation.
- Highlight featured stories with a **touch-friendly slider**.
- Choose **article layouts** with hero images, galleries or full-width content.
- Arrange **sidebar widgets** for the homepage, archives, pages and posts.
- Browse **author, date and tag archives** or subscribe to the RSS feed.
- Show **comments**, visitor counts and related posts with BlogHub.
- Switch sites with the **site picker** and use English or German translations.
- Import **demo articles and images** to explore the layouts.
- Free/To/Use - MIT Licensed and Open Source <3

## Requirements

NewsHub 1.3 is the final 1.x release and the last to support OctoberCMS 3.

- A modern browser
- PHP 8.0+ or the higher version required by your OctoberCMS installation
- [OctoberCMS](https://octobercms.com/) 3.7 or 4.2+
- [RatMD.BlogHub](https://octobercms.com/plugin/ratmd-bloghub) 1.5.x
- [RainLab.Blog](https://octobercms.com/plugin/rainlab-blog) 1.x or 2.x
- [RainLab.Pages](https://octobercms.com/plugin/rainlab-pages) 2.x or 3.x
- [RainLab.Sitemap](https://octobercms.com/plugin/rainlab-sitemap) 1.x
- [RainLab.Translate](https://octobercms.com/plugin/rainlab-translate) 2.x

| OctoberCMS | RainLab.Blog | RainLab.Pages |
| ---------- | ------------ | ------------- |
| 3.7        | 1.x          | 2.x           |
| 4.2–4.3    | 1.x or 2.x   | 2.x           |
| 4.4+       | 1.x or 2.x   | 2.x or 3.x    |

### Supported Plugins

These integrations are optional. Install only the plugins your site needs.

- [RainLab.User](https://octobercms.com/plugin/rainlab-user) 3.x for registration, email login and account settings.
- [RainLab.Forum](https://octobercms.com/plugin/rainlab-forum) 2.x with RainLab.User 3.x for community discussions.
- [JanVince.SmallContactForm](https://octobercms.com/plugin/janvince-smallcontactform) 1.70.0 or later within 1.x for contact forms.
- [JanVince.SmallGDPR](https://octobercms.com/plugin/janvince-smallgdpr) 2.x for the cookie banner and consent settings.
- [BlakeJones.MagicForms](https://octobercms.com/plugin/blakejones-magicforms) 1.6.x is **deprecated in NewsHub**. Use SmallContactForm for new forms.

## Installation

Run the following command from your OctoberCMS project root.

```sh
php artisan theme:install RatMD.NewsHub
```

Check the required plugin versions above. In the OctoberCMS backend, activate the generated child 
theme and customize its layout, colors and sidebars. Use the child theme for your overrides so they 
survive parent theme updates.

To try the sample layouts, run this optional command on a development site.

```sh
php artisan theme:seed ratmd-newshub
```

Use the parent theme name even when the child theme is active. The importer adds demo posts, images 
and layout settings. It skips existing post slugs.

Create a sitemap definition for the active theme. If you use SmallContactForm, configure its fields 
before opening the contact page. For SmallGDPR, define your cookie groups and scripts in the plugin 
settings.

See the [NewsHub setup guide](https://docs.rat.md/newshub-theme/guide/start.html) for more details.

## Documentation

Run `npm ci` and `npm run docs:dev` from the theme root. Use `npm run docs:build`.

## Thanks to

- [OctoberCMS](https://octobercms.com/) and [RainLab](https://github.com/rainlab) for the CMS and publishing tools.
- [Bootstrap](https://getbootstrap.com/) 5.3 and [Bootstrap Icons](https://icons.getbootstrap.com/) for the interface.
- [Flag Icons](https://flagicons.lipis.dev/) for language and region flags.
- [Embla Carousel](https://www.embla-carousel.com/) and [@rat.md/bs-lightbox](https://ratmd.github.io/bs-lightbox/) for sliders and galleries.
- [Vite](https://vite.dev/), [TypeScript](https://www.typescriptlang.org/) and [Sass](https://sass-lang.com/) for the frontend build.

## Support

The [NewsHub documentation](https://docs.rat.md/newshub-theme) covers theme settings, page builder 
elements and sidebar widgets.

- [Report a bug or request a feature](https://github.com/RatMD/newshub-theme/issues)
- [Read the changelog](CHANGELOG.md)
- [Contact us by email](mailto:info@rat.md)

## Copyright & License

Published under the [MIT License](LICENSE.md). \
Copyright © 2021 - 2026 Sam <sam@rat.md> (https://rat.md)

rat.md is an open-source initiative by pytesNET.
