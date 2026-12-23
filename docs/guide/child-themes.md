---
description: Identify the installed parent, override a partial and keep local changes through a NewsHub update.
---

# Parent and child themes

Think of the parent as the edition shipped by rat.md. Your child contains
the parts specific to your publication. It can start with one file.

```text
themes/
  ratmd-newshub/
    theme.yaml
    layouts/
    partials/
    config/
    seeds/
    assets/
  weekend/
    theme.yaml
    partials/
      page/
        footer.htm
```

`weekend` is an example. Check the actual directory in the CMS theme list.
The Marketplace installer normally creates and locks the parent and creates
a child. If you already have that child, use it. A checkout placed directly
in `themes/ratmd-newshub` may only contain the parent.

## Check the relationship

Open the child's `theme.yaml`. The parent value is the directory name.
For a new local child the essential settings look like this.

```yaml
name: Weekend
author: Weekend editorial team
parent: ratmd-newshub
```

Activate **Weekend** in the backend. Open **Site Theme** on that entry
and save the publication name. A different child can have different saved
options. Copying an override does not transfer database settings.

## Make a small override

1. Copy `ratmd-newshub/partials/page/footer.htm` to
   `weekend/partials/page/footer.htm`. Keep the component declarations
   above the separator.
2. Add a short editorial credit. Check it on the homepage and an article.
3. Change a menu in RainLab.Pages. It should still appear in the footer.
   If a link alone needed changing, the menu editor was enough.

October resolves the child's partial first. Unchanged partials still come
from the parent. The layouts deliberately resolve the bundled frontend
assets from the parent. See [Theme development](./development.md) for CSS
and JavaScript changes.

## Know where changes belong

| Task | Where to work |
| --- | --- |
| Change a colour or the article counters | Site Theme on the active child |
| Change the footer structure | The child's matching partial |
| Add a post field | The child's `ratmd.bloghub.post` section |
| Import the sample issue | Run `theme:seed` against the directory containing `seeds/data.yaml` |

BlogHub merges field options from global settings, parent and child in that
order. A child can change a label without redefining every option. See the
[BlogHub example](https://docs.rat.md/bloghub-plugin/guide/fields.html).

## Before an update

Keep overrides in version control. Compare each copied file with the old
and new parent versions. A copied footer will keep your credit and will
also miss any new upstream markup until you merge it. Back up the database
and media separately. Follow the [upgrade checklist](./upgrade.md).
