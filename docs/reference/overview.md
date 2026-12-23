---
description: "Find the setting, page or plugin that controls each part of a NewsHub magazine."
---

# NewsHub reference

Open **Site Theme** for the active theme and site. In a parent and child
installation, check the [active child](../guide/child-themes.md) before
editing. The tables here follow the theme’s field definitions.

## Find a setting

| What you see | Where to change it |
| --- | --- |
| Magazine name, slogan and logos | [General](./settings.md#general) |
| Date formats and language picker | [Preferences](./settings.md#preferences) |
| Browser metadata, icons and custom markup | [Metadata and snippets](./metadata.md) |
| Colour scheme and masthead | [Appearance](./design.md#appearance) and [Layout](./design.md#layout) |
| Links in the header or footer | [Menu positions](./design.md#menu-positions) |
| Lead stories and announcements | [Homepage](./homepage.md#homepage) |
| Counters and sharing links | [Content](./homepage.md#content) |
| Reading lists and navigation beside a story | [Sidebar positions](./sidebars.md) and [widget catalogue](./widgets.md) |

## Read a field table

The label is what an editor sees. The key underneath is the name used by the
theme. For example, a child partial can display the publication name like this.

```twig
{% if this.theme.site_name %}
    <strong>{{ this.theme.site_name }}</strong>
{% endif %}
```

A dash means the field has no explicit default. Existing saved values take
precedence. If a control is missing, look for a condition in its row and check
the controlling switch before editing a template.

## When the setting lives elsewhere

- For one headline or cover image, use the [post editor](../guide/posts.md).
- For columns within a static page, open the [Page Builder](../builder/overview.md).
- For comment permissions, use [BlogHub moderation](https://docs.rat.md/bloghub-plugin/guide/discussion.html).
- For a change after an update, compare the [changelog](../changelog/overview.md)
  with the [upgrade guide](../guide/upgrade.md).
