---
id: book.answer-legal-plugin-re-authorize
kind: generated
title: What happens when someone does this: Re-authorize a disconnected plugin, bringing it back as it was
status: generated
---

# What happens when: Re-authorize a disconnected plugin, bringing it back as it was

Action `legal-plugin.re-authorize`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/re-authorize.md](../part-9-settings/legal-plugin/re-authorize.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Re-authorize, primary" on Settings (ours: not built yet. In the header of a Disconnected plugin set up before).
- **Where the code starts it:** `screen.settings.plugin-page-re-authorize`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A Disconnected plugin that was set up before shows Re-authorize.
It asks again for the connection, prefilled, and brings the plugin back Live exactly as it was. Clavia
then starts fresh (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed).

(from [part-9-settings/legal-plugin/re-authorize.md](../part-9-settings/legal-plugin/re-authorize.md))

## 2. Rules it follows

#### legal-plugin.re-authorize.r.what-each-kind-asks · Re-authorize asks again for what the kind connects with, prefilled
**When** a legal admin presses Re-authorize on a Disconnected plugin that was set up before, **the system shall** open, for Slack, Re-authorize connection, the connection form with its name and tokens prefilled and the button Re-authorize, greyed until every field is filled; for Teams, the Microsoft sign-in prefilled with the account, then the Azure Bot form prefilled, both reconnected together; and for Gmail or Outlook, the sign-in prefilled with the mailbox.
- Status: decided.
- Example legal-plugin.re-authorize.x.lena-re-authorizes-slack-2: Given Slack 2, set up by Mia, was disconnected yesterday with #deal-desk dedicated; before that Priya asked in #deal-desk and Clavia was waiting on her yes; overnight Omar asked in #deal-desk; Ana had the Slack switch of the daily digest on. When Lena presses Re-authorize on Slack 2, keeps the prefilled name and tokens and presses Re-authorize. Then Slack 2 is Live, with #deal-desk still dedicated and Created by Lena, and the toast Slack 2 is connected again shows; no page of URLs shows; Omar's overnight ask gets no reply, and Priya's yes, typed after, raises nothing; read back: Ana's Notifications shows the Slack row on again, as she left it.

#### legal-plugin.re-authorize.r.back-as-it-was · Re-authorize brings the plugin back Live as it was, with the same URLs
**When** a re-authorize succeeds, **the system shall** set the plugin Live with its settings, reach, channels and CC list as they were, make the legal admin who re-authorized it its Created by, keep its request URLs and show no page of URLs to paste, bring people's earlier notification choices back on their own, and show the toast {Plugin name} is connected again, or Clavia is listening to {Mailbox} again for Gmail and Outlook.
- Status: decided.
- Example legal-plugin.re-authorize.x.lena-re-authorizes-slack-2: Given Slack 2, set up by Mia, was disconnected yesterday with #deal-desk dedicated; before that Priya asked in #deal-desk and Clavia was waiting on her yes; overnight Omar asked in #deal-desk; Ana had the Slack switch of the daily digest on. When Lena presses Re-authorize on Slack 2, keeps the prefilled name and tokens and presses Re-authorize. Then Slack 2 is Live, with #deal-desk still dedicated and Created by Lena, and the toast Slack 2 is connected again shows; no page of URLs shows; Omar's overnight ask gets no reply, and Priya's yes, typed after, raises nothing; read back: Ana's Notifications shows the Slack row on again, as she left it.

#### legal-plugin.re-authorize.r.starts-fresh · After Re-authorize Clavia starts fresh, and nothing sent while it was off is picked up
**When** a plugin is re-authorized, **the system shall** hear only messages and mails sent from then on, pick up nothing sent while it was Disconnected, and leave unraised every ask that was waiting on a yes when it was disconnected.
- Status: decided.
- Example legal-plugin.re-authorize.x.lena-re-authorizes-slack-2: Given Slack 2, set up by Mia, was disconnected yesterday with #deal-desk dedicated; before that Priya asked in #deal-desk and Clavia was waiting on her yes; overnight Omar asked in #deal-desk; Ana had the Slack switch of the daily digest on. When Lena presses Re-authorize on Slack 2, keeps the prefilled name and tokens and presses Re-authorize. Then Slack 2 is Live, with #deal-desk still dedicated and Created by Lena, and the toast Slack 2 is connected again shows; no page of URLs shows; Omar's overnight ask gets no reply, and Priya's yes, typed after, raises nothing; read back: Ana's Notifications shows the Slack row on again, as she left it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-plugin.re-authorize.r.what-each-kind-asks](../part-9-settings/legal-plugin/re-authorize.md) · Re-authorize asks again for what the kind connects with, prefilled (decided).
- **changed-while-open**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: [legal-plugin.re-authorize.r.what-each-kind-asks](../part-9-settings/legal-plugin/re-authorize.md) · Re-authorize asks again for what the kind connects with, prefilled (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: [legal-plugin.re-authorize.r.back-as-it-was](../part-9-settings/legal-plugin/re-authorize.md) · Re-authorize brings the plugin back Live as it was, with the same URLs (decided).
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: [legal-plugin.re-authorize.r.back-as-it-was](../part-9-settings/legal-plugin/re-authorize.md) · Re-authorize brings the plugin back Live as it was, with the same URLs (decided).
- **part-done**: [legal-plugin.re-authorize.r.starts-fresh](../part-9-settings/legal-plugin/re-authorize.md) · After Re-authorize Clavia starts fresh, and nothing sent while it was off is picked up (decided).
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: [legal-plugin.re-authorize.r.starts-fresh](../part-9-settings/legal-plugin/re-authorize.md) · After Re-authorize Clavia starts fresh, and nothing sent while it was off is picked up (decided).
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

None.


See also: [the legal-plugin page](../part-9-settings/legal-plugin/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
