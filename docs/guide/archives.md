---
description: Link to NewsHub archives, test a search query and inspect the magazine feed.
---

# Archives, search and RSS

Start with a published article that has an author, a category and two
tags. Open it signed out and follow each link. This tests far more than
opening the homepage and admiring the slider.

## Where the links go

The following routes are the default English paths. Replace sample slugs
with the ones on your site. The page name is the value to use in Twig.

| CMS page | Example path | What to check |
| --- | --- | --- |
| `magazine` | `/magazine` | Recent articles and pagination |
| `blog/post` | `/magazine/post/relay-shift-review` | One published article |
| `blog/category` | `/magazine/category/indie-games` | Posts assigned to Indie Games |
| `blog/author` | `/magazine/author/alex` | Author's posts and display name |
| `blog/tag` | `/magazine/tag/co-op` | Articles with the selected tag |
| `blog/date` | `/magazine/date/2025-03-18` | Articles published that day |
| `blog/search` | `/magazine/search?search=relay` | Search results |
| `magazine-feed` | `/feed` | RSS output |

In the supplied layout, `bloghubBase` enables multiple tags. Try
`co-op+puzzle` for articles with both or `co-op,puzzle` for either.
Define a public slug on each backend author to avoid publishing a login
name in a URL. See [BlogHub's archive guide](https://docs.rat.md/bloghub-plugin/guide/archives.html).

## Test two tags with three stories

Use the [first issue](./edition.md) to see how a combined archive works.
Create **Co-op** and **Puzzle** under **Blog → Tags** and use the lower-case
slugs below. Assign the tags in each post's categories tab.

[![Categories tab with Indie Games selected and the co-op and puzzle tags assigned](/cookbook/panel-categories.png)](/cookbook/panel-categories.png)

*Open Relay Shift in Blog → Posts. The category is a tick box. Add the two tags separately below it.*

| Story | Tags | `co-op+puzzle` | `co-op,puzzle` |
| --- | --- | --- | --- |
| Relay Shift review | `co-op`, `puzzle` | Included | Included |
| Pit Crew Panic | `co-op` | — | Included |
| Glass Circuit guide | `puzzle` | — | Included |

Open `/magazine/tag/co-op+puzzle` to find the overlap. Change the plus
to a comma to build a broader reading list. If the results surprise you,
open each single-tag archive first. Check the slugs and publication dates
before changing the template.

[![Co-op and Puzzle tag archive showing only the Relay Shift review](/cookbook/match.png)](/cookbook/match.png)

*With `co-op+puzzle`, only Relay Shift matches both tags.*

[![The same tag archive showing all three Save Point stories](/cookbook/either.png)](/cookbook/either.png)

*With `co-op,puzzle`, either tag is enough. The heading stays the same, so compare the results.*

## Browse the archives

The magazine header uses up to three featured images from the current page.
Pick a category to narrow the list. Category and tag archives offer direct links
to other categories or tags with published articles. Choose **All articles** to
return to the magazine. Longer lists put extra options under **More**.

In the date archive, choose **Year**, **Month** or **Day** first. Select a year,
pick a year and month, or open the calendar for a specific day. For example,
choosing **Month**, **2025** and **March** opens `/magazine/date/2025-03`.
Without JavaScript, choose a date within the period you want to browse.
Both English and German routes also accept ISO weeks such as `2025_12`.

The search field keeps your current query. Edit it to start again on page one
or choose **Reset** to clear it. Pagination keeps the search term in the URL.

To share a monthly issue from a child partial, use the page name and pass
the period as the `date` parameter. Omitting `page` starts at the first result.

```twig
<a href="{{ 'blog/date'|page({ date: '2025-03' }) }}">March 2025</a>
```

A date archive includes everything published in that period. Use a category
instead if your March issue also contains articles published in February.

## Link to search

The extended header includes search. For a separate search form, use the
page filter so a localised URL can be generated.

```twig
<form method="get" action="{{ 'blog/search'|page }}">
    <label for="issue-search">Search the magazine</label>
    <input id="issue-search" name="search" type="search" required>
    <button type="submit">Search</button>
</form>
```

Try one known word and one that should return nothing. Follow the second
page of a longer result set and check the term is still present.

[![Search field containing relay and a result for the Relay Shift review](/cookbook/find.png)](/cookbook/find.png)

*Try `relay` in the search field. Reset clears the query so you can start again.*

## Offer an RSS link

`pages/magazine-feed.htm` uses RainLab.Blog's `blogRssFeed` component with
`postsPerPage = 10`. Override that page in the child to change the number
of articles. Link to it with `{{ 'magazine-feed'|page }}`. Open the response
in a feed reader, check the newest title and follow its article URL.
The **RSS** link in the page head helps readers discover the feed. If the
feed opens directly but a reader cannot find it from the homepage, check
**RSS discovery** (`rss_link`) and look for `application/rss+xml` in the page source.

A list of XML tags in the browser is perfectly normal.
