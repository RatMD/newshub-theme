---
description: "Customise the palette, header, footer and menu positions."
---

# Colours and navigation

## Appearance

Enable dark mode to let readers change the Bootstrap colour scheme. The default scheme applies on the first visit. Later visits use `newshub-color-scheme` in local storage when available. The switch still works without storage until the page reloads.

A permanently dark header or footer can sit alongside a light page. Check the inverted logo and links in both modes. Enable the custom palette before editing brand colours. Review text contrast on alert backgrounds as well as on buttons.

<!-- options appearance -->

The palette sets CSS variables and their RGB equivalents. Colours compiled directly into Sass rules keep their original values.

## Layout

Use the condensed header to keep more of the lead story in view. Choose the extended header for extra navigation and actions. Put a language or colour switch at the top for quick access, at the bottom for a quieter masthead, or in both places. Enable the account integration before promoting the user action.

<!-- options layout -->

Search opens a local form in the extended header. Its results URL includes the search term, so you can bookmark it. The account menu requires RainLab.User 3.x. Both copyright fields accept Markdown. Try `© {year} {site_name}`.

## Menu positions

In RainLab.Pages, choose **Menus** and match the menu code exactly. The display name can be friendlier.

| Code | What goes there |
| --- | --- |
| `main-menu` | Primary sections. Keep the top level short and nest related links up to three levels deep. |
| `meta-menu` | Utility links in the extended header, such as About and Contact. |
| `social-menu` | Publication profiles. Check the destination of every external link. |
| `footer-menu` | Top-level groups with child links. Try Read, About and Contact. |

The old `footer-menu-1` and `footer-menu-2` positions are deprecated. Move their links into groups in `footer-menu` and check both mobile and desktop navigation.
