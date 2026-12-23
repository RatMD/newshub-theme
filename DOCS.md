# Getting started with NewsHub

[Full documentation](https://docs.rat.md/newshub-theme/) ·
[Live demo](https://themes.rat.md/newshub) · 
[Source code](https://github.com/RatMD/newshub-theme)

Let's put together a weekend magazine. You will need a handful of articles, a few good photographs
and a name for the publication. The name can wait. The coffee probably cannot.

NewsHub is a responsive October CMS theme for blogs and magazines. RainLab.Blog holds the stories.
BlogHub adds editorial fields, tags and discussions. RainLab.Pages provides static pages and menus.
NewsHub brings them together on the front page.

## Check the requirements

NewsHub 1.3 is the final release series supporting OCv3. Use PHP 8.0 or later within PHP 8, or the
higher minimum required by your CMS.

- OCv3.7 requires RainLab.Blog 1.x and RainLab.Pages 2.x.
- OCv4.2 and OCv4.3 support Blog 1.x or 2.x with Pages 2.x.
- On OCv4.4 and later within OCv4, Pages 3.x is also supported.

For all three combinations install RatMD.BlogHub 1.5.x, RainLab.Translate 2.x and RainLab.Sitemap
1.x. You can use the bundled assets without installing Node.js.

Already using NewsHub? Follow the
[upgrade guide](https://docs.rat.md/newshub-theme/guide/upgrade.html) before updating the parent.

## Install the theme

Add NewsHub and the required plugins to your October CMS project. Install RainLab.Blog before
BlogHub. The [installation guide](https://docs.rat.md/newshub-theme/guide/start.html) includes
version-specific commands.

From your October CMS root, run

```sh
php artisan plugin:list
php artisan theme:install RatMD.NewsHub
```

Open the backend theme list and activate the generated child. The parent supplies the shipped
layouts and assets. Keep your own changes in the child so the next update leaves them in place. See
[Parent and child themes](https://docs.rat.md/newshub-theme/guide/child-themes.html) for a footer
example.

## Take the demo for a spin

Explore the [live magazine](https://themes.rat.md/newshub) or import the sample articles on a
development site. Use the directory containing the parent theme's seed files, even when the child is
active.

```sh
php artisan theme:seed ratmd-newshub
```

The importer adds posts, images and article layout choices. Existing slugs are skipped. Back up your
data before importing into a populated site. You do not need to seed the theme to publish your own
stories.

## Publish your first issue

1. Open **Site Theme** for the active child. Enter a publication name, upload a logo and check the
   light and dark colour schemes.
2. In **Blog**, create a Weekend category and publish three articles with landscape images. Give the
   lead story a short title and subtitle under **Appearance**.
3. In **Homepage**, enable the hero slider, select Weekend and set the number of posts to three.
   Check the newest published story appears first.
4. In RainLab.Pages, edit `main-menu` and link to the category. Add contact and privacy links to
   `footer-menu`.
5. Open an article while signed out. Follow its author, try the search and check `/feed` in a feed
   reader.

Continue with [Your first issue](https://docs.rat.md/newshub-theme/guide/edition.html),
[Article layouts](https://docs.rat.md/newshub-theme/guide/posts.html) and the
[widget catalogue](https://docs.rat.md/newshub-theme/reference/sidebars.html).

## Build a feature page

Create a static page in RainLab.Pages and choose **Page Builder**. Add a section, a heading and a
two-column flexbox container. Place a text teaser on the left and a card on the right. Preview it on
a phone before adding the gallery.

Browse the [live examples](https://themes.rat.md/newshub/page-builder) or try the
[page recipes](https://docs.rat.md/newshub-theme/builder/recipes.html). The
[builder guide](https://docs.rat.md/newshub-theme/builder/overview.html) covers all 18 elements.

## Before you invite readers

- Configure a sitemap for the active theme and replace sample links and contact details.
- Check [languages and regional editions](https://docs.rat.md/newshub-theme/guide/localisation.html)
  on an article as well as the homepage.
- For member accounts and discussions, use RainLab.User 3.x and RainLab.Forum 2.x.
- For a new contact form, use JanVince.SmallContactForm 1.70+ within 1.x at `/contact-janvince`. The
  sample at `/contact` uses deprecated MagicForms 1.6.x.
- For cookie preferences, configure JanVince.SmallGDPR 2.x and link to `/cookies`.

Only enable the [optional integrations](https://docs.rat.md/newshub-theme/guide/plugins.html) you
need.

## Need a little help?

Start with [Troubleshooting](https://docs.rat.md/newshub-theme/guide/troubleshooting.html) or search
[GitHub issues](https://github.com/RatMD/newshub-theme/issues). A small example, your CMS and plugin
versions and the name of the affected page make a good report.
