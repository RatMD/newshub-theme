---
description: "Create a static feature with reusable elements, columns and a gallery."
---

# Getting Started {#building-a-page}

Open RainLab.Pages, create a static page and select the **Page Builder** layout. Give the page a title and URL. Add content elements to the repeater and arrange them in reading order. Save and preview after each group.

Open **Components** on the demo site to browse 16 guides. Each one pairs a
publishing task with live examples. Use **On this page** to jump to a variant,
then follow the links below the examples to continue. The directory also shows
how **Section** and **Content** work together, covering all 18 elements.

## A game review in five steps

1. Add a [section](./section.md) and enable its container.
2. Add a [heading](./header.md) called *Relay Shift review*. Set the ID to `relay-shift` so you can link to `#relay-shift`.
3. Insert a [flexbox container](./flexbox.md) with two columns. Put a text teaser on the left and a card with game details on the right.
4. Below the columns, add a [gallery](./gallery.md) and a short [accordion](./accordion.md) for co-op questions.
5. Check the page at phone width, follow the anchor and open a screenshot. If you enable the sidebar, check the columns again with less space available.

## Page configuration

Enable **Use container** to align the content with the page title. **Show sidebar** takes effect only inside that container. For an edge-to-edge feature, turn off the page container and wrap the text in individual sections instead.

## Shared controls

| Control | How to use it |
| --- | --- |
| Name | A reminder for editors in the repeater. Use “Relay Shift system requirements” instead of “Block 7”. |
| Title and layout | Enter a visible label and choose its heading level. A hidden layout retains an editor label where supported. |
| ID and classes | Enter a unique ID without `#` and space-separated CSS classes without dots. |
| Spacing | Outer before and after add margins. Inner before and after add padding inside the background. |

In the tables, **partial** means a custom editor such as the spacing controls. **Repeater** lets you add and reorder items. A dash indicates no explicit default. Some controls depend on earlier choices.

## Components {#find-an-element}

The **Components** sidebar lists all 18 components by name. Each page includes
a working example and a field table drawn from the theme's editor definitions.

| Component | When to use it |
| --- | --- |
| [Accordion](./accordion.md) | Let readers expand individual questions and answers. |
| [Alert and callout](./alert.md) | Highlight a warning or set a quiet note apart from the article. |
| [Bootstrap carousel](./carousel.md) | Show one photograph or story at a time. |
| [Card](./card.md) | Introduce one story with an image, a short summary and a link. |
| [Card group](./cardgroup.md) | Present several related stories in matching cards. |
| [Content](./content.md) | Write a paragraph or format a longer passage in your preferred editor. |
| [Double click](./doubleclick.md) | Wait for a reader to activate an external embed before loading it. |
| [Embla slider](./slider.md) | Let readers drag through a row of stories. |
| [Flexbox container](./flexbox.md) | Arrange different components in responsive columns. |
| [Gallery](./gallery.md) | Show several photographs together and optionally open them in a lightbox. |
| [Heading](./header.md) | Introduce a chapter and give readers a link to it. |
| [Image](./image.md) | Place one photograph alongside its explanation. |
| [List](./list.md) | Present steps, bullet points or pairs of terms and definitions. |
| [Quotation](./quote.md) | Highlight a quotation and credit the speaker. |
| [Section](./section.md) | Give several components a shared background and content width. |
| [Separator](./separator.md) | Mark a change of topic with space or a horizontal rule. |
| [Tabs](./tabs.md) | Let readers switch between alternative views in the same space. |
| [Text with teaser](./teaser.md) | Pair a short introduction with the full story. |

## Explore the examples

Open `/page-builder` in the supplied theme or [visit the demonstration](https://themes.rat.md/newshub/page-builder). The examples remain part of NewsHub 1.3. You can experiment on a development copy without changing the published guide.

Ready to combine elements? Try the [three page recipes](./recipes.md).
