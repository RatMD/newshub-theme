---
description: Build a front page, a two-column article and a click-to-load video gallery with RainLab.Pages.
---

# Page recipes

[Create a static page](./overview.md) with the **Page Builder** layout. Work on a copy
while trying these recipes. You can compare the [demo pages](https://themes.rat.md/newshub/page-builder)
as you go.

## Magazine landing page

1. Start with a full-width [section](./section.md) and enable its
   inner container. Set the background once for the whole band.
2. Add a heading for the [Save Point issue](../guide/edition.md) and a [text teaser](./teaser.md) linking
   to the lead story. Use Content for uninterrupted article text.
3. Add a [card group](./cardgroup.md) for the other two games. Give each
   one a short title, landscape image and distinct link. A single card is
   easier to place beside an unrelated block.
4. For a long selection, choose a [slider](./slider.md) to show several
   stories together. A [Bootstrap carousel](./carousel.md) gives one screenshot the whole stage.

These are editorial selections. For a front page that changes every time
you publish, configure the [homepage hero](../reference/homepage.md).

## Two-column article

Use a section for the background and a [flexbox container](./flexbox.md)
for the columns. Put the main story in the first column with
`col-12 col-lg-8`. Give the second `col-12 col-lg-4` and add a card with game details
or short list of opening times. Keep the heading outside the columns.
If you also enable the page sidebar, check how much room is left for the
story. On a phone the article should precede the practical details.

## Video gallery

1. Add a heading and one [Double click](./doubleclick.md)
   element per video. Name the provider and explain what the button loads.
2. Paste trusted embed markup in the content field. Keep the thumbnail
   local so it can load without contacting the video provider.
3. Add a short text summary or transcript below each clip. A reader watching a
   boss fight on mute will appreciate the warning about the second phase.
4. Reload with the network panel open. Check that the player is absent
   until activation and that activating one video leaves the others alone.

If other scripts load the same provider, review [cookie preferences](../guide/plugins.md#cookie-preferences)
as well.
