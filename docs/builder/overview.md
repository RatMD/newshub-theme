---
description: "Create a static feature with reusable elements, columns and a gallery."
---

# Building a page

Open RainLab.Pages, create a static page and select the **Page Builder** layout. Give the page a title and URL. Add content elements to the repeater and arrange them in reading order. Save and preview after each group.

Open **Components** on the demo site to browse 16 guides. Each one pairs a
publishing task with live examples. Use **On this page** to jump to a variant,
then follow the links below the examples to continue. The directory also shows
how **Section** and **Content** work together, covering all 18 elements.

## A weekend guide in five steps

1. Add a [section](./section.md) and enable its container.
2. Add a [heading](./header.md) called *A day on the coast*. Set the ID to `coast` so you can link to `#coast`.
3. Insert a [flexbox container](./flexbox.md) with two columns. Put a text teaser on the left and a route card on the right.
4. Below the columns, add a [gallery](./gallery.md) and a short [accordion](./accordion.md) for travel questions.
5. Check the page at phone width, follow the anchor and open a photograph. If you enable the sidebar, check the columns again with less space available.

## Page configuration

Enable **Use container** to align the content with the page title. **Show sidebar** takes effect only inside that container. For an edge-to-edge feature, turn off the page container and wrap the text in individual sections instead.

## Shared controls

| Control | How to use it |
| --- | --- |
| Name | A reminder for editors in the repeater. Use “Saturday timetable” instead of “Block 7”. |
| Title and layout | Enter a visible label and choose its heading level. A hidden layout retains an editor label where supported. |
| ID and classes | Enter a unique ID without `#` and space-separated CSS classes without dots. |
| Spacing | Outer before and after add margins. Inner before and after add padding inside the background. |

In the tables, **partial** means a custom editor such as the spacing controls. **Repeater** lets you add and reorder items. A dash indicates no explicit default. Some controls depend on earlier choices.

## Find an element

Choose a group to compare elements, or open an element directly for a
worked example and its fields. The tables follow the theme’s editor definitions.

| Group | Elements |
| --- | --- |
| [Sections and columns](./layout.md) | [Section](./section.md) · [Flexbox container](./flexbox.md) · [Separator](./separator.md) |
| [Text and headings](./writing.md) | [Heading](./header.md) · [Content](./content.md) · [Text with teaser](./teaser.md) · [List](./list.md) · [Quotation](./quote.md) |
| [Cards and notices](./cards.md) | [Alert and callout](./alert.md) · [Card](./card.md) · [Card group](./cardgroup.md) |
| [Images and galleries](./media.md) | [Image](./image.md) · [Gallery](./gallery.md) |
| [Carousel and slider](./slider.md) | [Bootstrap carousel](./carousel.md) · [Embla slider](./slider.md) |
| [Accordions, tabs and embeds](./interactive.md) | [Accordion](./accordion.md) · [Tabs](./tabs.md) · [Double click](./doubleclick.md) |

## Explore the examples

Open `/page-builder` in the supplied theme or [visit the demonstration](https://themes.rat.md/newshub/page-builder). The examples remain part of NewsHub 1.3. You can experiment on a development copy without changing the published guide.

Ready to combine elements? Try the [three page recipes](./recipes.md).
