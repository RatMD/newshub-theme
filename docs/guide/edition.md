---
description: "Turn three indie games into a homepage, a reading list and a useful archive."
---

# Your first issue

Let's put together the first issue of *Save Point*, a fictional gaming
magazine. This issue covers indie games you can finish in an evening. Two need
a second player. The third is for when your co-op partner says “five more
minutes” and disappears for the night.

Create these three posts on a development site. The games are fictional too,
so feel free to substitute your own screenshots and titles.

| Article | Slug | Tags |
| --- | --- | --- |
| Relay Shift review – Can two players run one space station? | `relay-shift-review` | `co-op`, `puzzle` |
| Pit Crew Panic – One driver, one mechanic | `pit-crew-panic` | `co-op` |
| Glass Circuit – A spoiler-free guide to the first puzzle | `glass-circuit-guide` | `puzzle` |

Start with the [Relay Shift review](./posts.md) if you want to try the
article layouts. The [archive exercise](./archives.md#test-two-tags-with-three-stories)
uses the tags in the last column.

The screenshots use October CMS 4.4 and NewsHub 1.3. Select any screenshot
to open it at full size.

## Give the lead story a home

1. In RainLab.Blog, create an **Indie Games** category with the slug `indie-games`.
   Assign all three stories to it. Give each a landscape screenshot as its featured image,
   keeping the main subject near the centre for narrower screens.
2. Publish *Glass Circuit* first, *Pit Crew Panic* second and *Relay Shift* last.
   Give them distinct times in the past. The slider sorts by publication
   time, so the review takes the lead.

[![RainLab.Blog posts filtered to the three published Save Point stories](/cookbook/published.png)](/cookbook/published.png)

*Blog → Posts. Compare the publication dates. Relay Shift is the newest of the three.*

### Configure the slider

Open **Site Theme → Homepage** on the active theme. Enable the hero
slider, set **Post category** to **Indie Games** and **Number of posts** to three. Save and
open the homepage in a private window.

[![Homepage settings with Hero slider enabled, three posts and the Indie Games category](/cookbook/panel-homepage.png)](/cookbook/panel-homepage.png)

*Site Theme → Homepage. The category selects the stories and the number sets the limit.*

[![Save Point homepage featuring Relay Shift, Pit Crew Panic and Glass Circuit](/cookbook/hero.png)](/cookbook/hero.png)

*On a wide screen all three slides fit in a row. Try a narrower window to see the navigation arrows.*

The count limits how many stories are fetched. Screen width determines how many
fit side by side. With two published stories and a scheduled third,
you get two slides until the third goes live. Leave the category empty
to draw from the whole magazine.

## Give readers a second route

In RainLab.Pages, edit `main-menu`. Add a link to the **Indie Games** blog
category and choose `blog/category` as the target page. Open the link
and check that all three stories appear at `/magazine/category/indie-games`.

[![Indie Games category archive with all three articles and the active menu link](/cookbook/all-indies.png)](/cookbook/all-indies.png)

*The Indie Games link now opens the full category archive. It still works when the slider selection changes.*

The homepage also has a **Latest** section. It follows publication dates
across the magazine, so a story can appear there and in the slider.
For something different, try a reading list of older game guides.

1. Create a **Guides** category. Assign it to *Glass Circuit* as well as
   **Indie Games** so you can test the filter with just these three posts.
2. Under **Site Theme → Sidebars → Homepage**, add **Articles** and
   set **Article selection** to **Posts by Category** and choose **Guides**.
   Enter *Game guides* as the widget title.
3. Look beside the article list on a wide screen and below it on a phone.

[![Homepage sidebar with an Articles widget filtered by Guides](/cookbook/widgets.png)](/cookbook/widgets.png)

*Site Theme → Sidebars. Select the homepage first to reveal the widget editor.*

[![Glass Circuit listed beside the Game guides sidebar widget](/cookbook/reading.png)](/cookbook/reading.png)

*The main list shows recent posts. Only Glass Circuit has the Guides category, so it also appears on the right.*

The first custom widget replaces the defaults for that position. Add
**Categories** too if you want to keep those links. The
[widget catalogue](../reference/widgets.md) covers the other filters.

## Add a temporary notice

Suppose you're hosting a co-op session. Enable the notice under **Homepage**,
enter *Play Relay Shift with us* as the title and *Join the lobby on Friday
at 19:00 UTC* as the message. Add a link to the event page to make the
whole notice clickable. A link alone leaves the notice invisible. It needs
a title or some text.

[![Notice settings with the event title, link and start time](/cookbook/panel-notice.png)](/cookbook/panel-notice.png)

*Use the address of your event page in Notice link. The example uses `/events`.*

[![Play Relay Shift with us above the Latest Articles heading](/cookbook/banner.png)](/cookbook/banner.png)

*Look just below the slider. The whole strip links to the event.*

Switch the notice off after the session. For regular events,
[build a static page](../builder/overview.md) with the schedule and link to it
each time.

## Prepare the next issue

Keep **Indie Games** on every story so the archive grows. For a hand-picked
front page, create a second category called **This week**, assign it to
the stories you want and select it in the slider settings. Next Friday,
move just that category to the new selection. The old links still work
and you can leave the publication dates alone.

See [Homepage and articles](../reference/homepage.md) for all the controls.
