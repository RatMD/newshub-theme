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
| `blog/post` | `/magazine/post/the-last-ferry` | One published article |
| `blog/category` | `/magazine/category/weekend` | Posts assigned to Weekend |
| `blog/author` | `/magazine/author/alex` | Author's posts and display name |
| `blog/tag` | `/magazine/tag/coast` | Articles with the selected tag |
| `blog/date` | `/magazine/date/2025-03-18` | Articles published that day |
| `blog/search` | `/magazine/search?search=ferry` | Search results |
| `magazine-feed` | `/feed` | RSS output |

In the supplied layout, `bloghubBase` enables multiple tags. Try
`coast+travel` for articles with both or `coast,travel` for either.
Define a public slug on each backend author to avoid publishing a login
name in a URL. See [BlogHub's archive filters](https://docs.rat.md/bloghub-plugin/reference/components.html).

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

## Offer an RSS link

`pages/magazine-feed.htm` uses RainLab.Blog's `blogRssFeed` component with
`postsPerPage = 10`. Override that page in the child to change the number
of articles. Link to it with `{{ 'magazine-feed'|page }}`. Open the response
in a feed reader, check the newest title and follow its article URL.
A list of XML tags in the browser is perfectly normal.
