---
description: "Connect accounts, community discussions, contact forms and cookie preferences."
---

# Optional plugins

Install only the integrations you plan to use. Check each plugin’s CMS requirements as well as the version ranges below. Hide unused links in your menus.

## Accounts and discussions

Use **RainLab.User 3.x**. Install it through the backend, check registration
and activation settings and configure outbound mail. Enable the account
button in **Site Theme → Layout**. Test with a frontend member. A backend
login is a different account.

| Page | Purpose | Check |
| --- | --- | --- |
| `/account` | Sign in, register and edit a profile | Sign out and sign back in by email |
| `/account-remember` | Request a password reset | Open the emailed link in a second session |
| `/account-remember/:code` | Complete a reset | Check the new password works |

The supplied pages include the account, authentication, registration and
reset components. If you already have account pages, check which is marked
as the default before changing redirects.

### Community forum

Install **RainLab.Forum 2.x** alongside User 3.x. Create a channel and a
test topic. Start at `/forum`, then follow the links to `/forum/channel/:slug`,
`/forum/topic/:slug` and `/forum/member/:slug`. If a link is wrong, compare
`channelPage`, `topicPage` and `memberPage` in `pages/forum.htm` with the
names of your child pages. Check guest visibility before adding the forum
to `main-menu`.

## Contact forms

NewsHub ships two examples. Decide where **Contact** should lead before
publishing your menu.

| Plugin | Supplied path | Source |
| --- | --- | --- |
| JanVince.SmallContactForm 1.70.0 or later within 1.x | `/contact-janvince` | Static page `contact-janvince` |
| BlakeJones.MagicForms 1.6.x (deprecated) | `/contact` | CMS page `pages/contact.htm` |

For new sites choose **SmallContactForm**. Configure its fields, required
values, recipient and mail transport. In RainLab.Pages open the static
example and check that its `contactForm` snippet is present. Point your
menu there. If you want the shorter path, move the existing CMS route
out of the way in your child before assigning `/contact` to the static page.

For a migration, compare the old `emptyForm` rules for first name, last
name, email and message with your new form. Check the success message
and any unwanted mail recipients. Submit an empty form, then send a message
to a test mailbox and confirm delivery before retiring the old link.

## Cookie preferences

Use **JanVince.SmallGDPR 2.x**. Set up groups, assign the scripts in the
plugin and link to `/cookies` in the footer. The static page uses the
`cookiesManage` snippet. The default layout renders `cookiesConfig` in
the head and `cookiesBar` near the end of the body.

In a fresh browser profile, decline optional groups, reload and inspect
the network requests. Change the choice on the cookies page and repeat.
A script pasted directly into a theme snippet can run independently of
the plugin. For individual videos see the [click-to-load recipe](../builder/recipes.md#video-gallery).
