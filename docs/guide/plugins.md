---
description: "Connect accounts, community discussions, contact forms and cookie preferences."
---

# Optional plugins

Start with the task a reader needs to complete. A contact form can work
without a member account. A forum needs both accounts and a place for
the discussion. For comments beneath an article, start with
[BlogHub comments](https://docs.rat.md/bloghub-plugin/guide/discussion.html).

| Reader wants to… | Install | First place to check |
| --- | --- | --- |
| Manage a profile | RainLab.User 3.x | [Account pages](#accounts-and-discussions) |
| Start a topic | RainLab.Forum 2.x and RainLab.User 3.x | [Forum channels](#community-forum) |
| Send the editors a tip | JanVince.SmallContactForm 1.70+ within 1.x | [Contact page](#contact-forms) |
| Revisit a cookie choice | JanVince.SmallGDPR 2.x | [Cookie preferences](#cookie-preferences) |

Check the plugin's own requirements against your October CMS version.
Install and configure one integration at a time. Open the destination
directly as a visitor before adding it to a public menu.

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

[![RainLab.User registration form and Sign in tab on the Save Point account page](/cookbook/membership.png)](/cookbook/membership.png)

*Open `/account` while signed out. Existing members can switch to Sign in on the same page.*

The supplied pages include the account, authentication, registration and
reset components. If you already have account pages, check which is marked
as the default before changing redirects.

For a complete check, register a test address, complete any activation
step and sign out. Request a reset and follow the link from the message.
If the form appears but the message never arrives, check outbound mail
and the application log before editing the account template.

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

[![SmallContactForm Fields tab with name, email and message in order](/cookbook/form-fields.png)](/cookbook/form-fields.png)

*Settings → Contact form → Fields. Expand each row to set its label and field type.*

[![Save Point contact form showing the three labelled fields and Send button](/cookbook/message.png)](/cookbook/message.png)

*On `/contact-janvince`, check the labels and field order before testing delivery.*

For a migration, compare the old `emptyForm` rules for first name, last
name, email and message with your new form. Check the success message
and any unwanted mail recipients. Submit an empty form, then send a message
to a test mailbox and confirm delivery before retiring the old link.

### When the contact page looks empty

Open `/contact-janvince` directly. If you see the page heading but no form,
check the **contactForm** snippet in the static page and confirm the plugin
is enabled. If the form works there but **Contact** still opens the old
form, edit the link in `main-menu`. If submission succeeds but the inbox
stays empty, check the recipient and mail transport.

## Cookie preferences

Use **JanVince.SmallGDPR 2.x**. Set up groups, assign the scripts in the
plugin and link to `/cookies` in the footer. The static page uses the
`cookiesManage` snippet. The default layout renders `cookiesConfig` in
the head and `cookiesBar` near the end of the body.

[![Cookie preferences page showing required essential cookies and optional gameplay videos](/cookbook/choices.png)](/cookbook/choices.png)

*In this example, readers can opt into gameplay videos while essential cookies stay enabled.*

In a fresh browser profile, decline optional groups, reload and inspect
the network requests. Change the choice on the cookies page and repeat.
A script pasted directly into a theme snippet can run independently of
the plugin. For individual videos see the [click-to-load recipe](../builder/recipes.md#video-gallery).
