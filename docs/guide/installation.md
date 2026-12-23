---
description: "Install the dependencies, activate the child theme and optionally import sample posts."
---

# Installation

On an existing site, read [Upgrading to 1.3](./upgrade.md) first. On a
fresh site, connect the CMS to the Marketplace project that contains
[NewsHub](https://octobercms.com/theme/ratmd-newshub) and its dependencies.

## Check the plugins

Run `php artisan plugin:list` from the CMS root. Compare the output with
the [compatibility table](./start.md#choose-a-compatible-set). Install missing plugins through the backend or Artisan.
For example, on OCv3.7 use the following compatible lines once BlogHub 1.5
is available to your project. Skip dependencies already installed.

```sh
php artisan plugin:install RainLab.Blog --want=1.7
php artisan plugin:install RainLab.Pages --want=2.0
php artisan plugin:install RainLab.Sitemap --want=1.0
php artisan plugin:install RainLab.Translate --want=2.0
php artisan plugin:install RatMD.BlogHub --want=1.5
```

On OCv4.2+ you can choose `--want=2.0` for Blog. On OCv4.4+ you can
also choose `--want=3.0` for Pages. A two-part version selects a compatible
range. Check the resolved versions before continuing.

## Activate the child

```sh
php artisan theme:install RatMD.NewsHub
```

Open the theme list in the backend and activate the generated child.
Check its parent before editing anything. The parent supplies the shipped
files. The child holds your overrides. See [Parent and child themes](./child-themes.md)
if you installed a checkout or already have a theme called NewsHub.

## Try a sample issue

On a development site, run the following command using the **parent** directory name, even if a child is active.

```sh
php artisan theme:seed ratmd-newshub
```

The importer adds sample posts, images and layout settings. It skips existing post slugs. Back up your settings before running it on a populated site. To explore the layouts without importing anything, [visit the demo](https://themes.rat.md/newshub).

If the parent directory has another name, substitute that name in the command.
Open **Blog → Posts** and compare the list with `/magazine` in a private window.
A draft can look perfectly healthy in the editor and still be absent from the magazine.

The sample issue leaves RainLab.Blog’s first post and existing articles alone.
Unpublish the welcome post if you no longer need it. The importer does not
create backend accounts. The sample author and tag links appear once a
published article belongs to author `sam` or carries the tag `demonstration`,
respectively.

## Check the installation

Open an article, follow its category and check that the stylesheet and images load.
If the articles appear but the header is empty, the next step is to
[configure the menu and homepage](./usage.md#set-up-the-front-page).
For missing templates or broken assets, see [Troubleshooting](./troubleshooting.md).
