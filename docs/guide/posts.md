---
description: "Choose a post layout, crop a lead image and control the headline in the hero slider."
---

# Publishing articles

A long headline can look great on an article and take up most of a phone
screen in the slider. NewsHub lets you write for both spaces and choose
how the screenshots fit around the text.

## Prepare the article

In RainLab.Blog, open the lead story from [your first issue](./edition.md)
or create it now. Use *Relay Shift review – Can two players run one space
station?* as the title and `relay-shift-review` as the slug. Choose an author,
select **Indie Games** and add the review and publication date.

Try this excerpt: *One of us can see the wiring. The other has the tools.
Neither of us can agree on which cable is blue.*
The article header places it below the title and strips HTML tags, so
keep links and formatting in the body. Add a screenshot of the station as
the first featured image. It becomes the cover.

Open **Appearance** in the post editor. BlogHub reads these fields from
the NewsHub theme. If the tab is missing, check that BlogHub is active
and that the current theme is NewsHub or [its child](./child-themes.md).

## Headlines in small spaces

Set **Simple Title** (`simple_title`) to *Relay Shift* and
**Simple Subtitle** (`simple_subtitle`) to
*Co-op puzzle review*. Include the article in the
[hero selection](./edition.md#give-the-lead-story-a-home) and open the slide.
The subtitle sits above the shorter title. Follow the link and you should
see the full headline again.

[![Appearance tab showing Co-op puzzle review as the subtitle and Relay Shift as the short title](/cookbook/panel-appearance.png)](/cookbook/panel-appearance.png)

*Blog → Posts → Appearance. The subtitle field comes first. The full title stays at the top of the editor.*

[![Relay Shift review showing its full headline, excerpt and space station cover](/cookbook/review.png)](/cookbook/review.png)

*The article keeps the longer headline. Compare it with the [homepage slider](./edition.md#configure-the-slider).*

The slider checks whether both fields are defined. If either key is missing
it uses the article title. A saved empty string can still count as defined,
so fill in both when using a custom headline.

## Choose a layout

| Post Layout | Value | When to use it |
| --- | --- | --- |
| Default Layout | `default` | A regular article with space for related navigation |
| Fullwidth Layout | `fullwidth` | A screenshot showcase or a guide with wide maps |
| Hero-Image Layout | `heroimage` | A story with a strong opening image |
| Featured Layout | `featured` | A feature that needs a distinct introduction |

## Preview the same story in two layouts

Add two more featured images, one of the wiring diagram and one of the toolkit.
Try these changes on your development site, saving and reloading the same
article after each step.

1. Choose **Default Layout** and set **Featured Images View** (`images`)
   to **Show as Gallery (with Lightbox)**. All three pictures
   appear together in the header.
2. Switch to `heroimage`. The station opens the review. The diagram and the
   toolkit now appear after the text.
3. Change `gallery` to `carousel` to browse the extra images one at a time.
   Choose `hidden` to keep just the cover. The files remain attached.

With a single featured image there is no series to display. If the gallery
seems to have disappeared, check the number of featured images first.
Screenshots inserted in the article body are separate.

A full-width article also changes where readers find the
[sidebar widgets](../reference/sidebars.md). Custom widgets move below
the discussion and the default widgets are omitted.

## After publication

Open `/magazine/post/relay-shift-review`. Follow the author and category links, check the share URL and confirm that the article appears in the feed. A comment count alone does not enable discussion. See [BlogHub moderation](https://docs.rat.md/bloghub-plugin/guide/discussion.html) for the plugin settings.

Try the [archive and feed checks](./archives.md) before announcing the issue.
