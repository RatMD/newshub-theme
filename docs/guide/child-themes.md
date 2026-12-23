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
  savepoint/
    theme.yaml
    partials/
      page/
        footer.htm
```

`savepoint` is an example. Check the actual directory in the CMS theme list.
The Marketplace installer normally creates and locks the parent and creates
a child. If you already have that child, use it. A checkout placed directly
in `themes/ratmd-newshub` may only contain the parent.

## Check the relationship

Open the child's `theme.yaml`. The parent value is the directory name.
For a new local child the essential settings look like this.

```yaml
name: Save Point
author: Save Point editorial team
parent: ratmd-newshub
```

Activate **Save Point** in the backend. Open **Site Theme** on that entry
and save the publication name. A different child can have different saved
options. Copying an override does not transfer database settings.

## Make a small override

For a line of plain text below the logo, try **General → Site slogan**
first. To add a separate credit with a link to the editorial team, use a
partial override. That way the slogan can still change with each issue.

1. Copy `ratmd-newshub/partials/page/footer.htm` to
   `savepoint/partials/page/footer.htm`. Keep the menu declarations above
   the `==` separator.
2. Find the block that prints `this.theme.site_slogan`. Immediately after
   its `{% endif %}`, inside the first `<section>`, add the following.

   ```twig
   <p class="savepoint-credit">
       Edited by <a href="mailto:editor@example.org">the Save Point team</a>.
   </p>
   ```

3. Replace the sample address. Open the homepage and an article. Both
   should show one credit below the slogan, with the original menus intact.
4. Clear the slogan temporarily on your test site. The credit should stay
   visible. If it disappears, move it outside the slogan condition.

If nothing changes, check the active theme for the current site and compare
the two relative paths. A file under `partials/footer.htm` cannot override
`partials/page/footer.htm`. Once you see the credit,
[style it in the child](./development.md#style-the-credit-in-the-child-theme).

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
