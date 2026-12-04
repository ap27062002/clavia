---
id: book.answer-legal-plugin-set-always-cc
kind: generated
title: What happens when someone does this: Choose who is always copied on replies from an intake mailbox
status: generated
---

# What happens when: Choose who is always copied on replies from an intake mailbox

Action `legal-plugin.set-always-cc`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/set-always-cc.md](../part-9-settings/legal-plugin/set-always-cc.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Intake inbox; the mailbox as a chip; Always CC; Select people or Add more; + Add custom email; the summary line" on Settings (ours: not built yet. On a live Gmail or Outlook plugin's page).
- **Where the code starts it:** `screen.settings.plugin-page-always-cc`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). On a live Gmail or Outlook plugin's page, under Intake inbox, a
legal admin chooses people and addresses who are always copied on Clavia's replies to asks sent to
that mailbox (dec.2026-12-02.always-cc-takes-any-address-on-intake-replies).

(from [part-9-settings/legal-plugin/set-always-cc.md](../part-9-settings/legal-plugin/set-always-cc.md))

## 2. Rules it follows

#### legal-plugin.set-always-cc.r.the-cc-picker · Always CC holds chosen people and typed addresses, with a summary line
**When** a legal admin opens Always CC on a live Gmail or Outlook plugin, **the system shall** show the connected mailbox as a chip, the chosen people and addresses as chips each with ×, Select people when none is chosen and Add more otherwise, an open list of checkbox rows (avatar, name, email) with + Add custom email at its foot, which becomes an email box with Add, refusing an invalid address with Enter a valid email address, and a summary line under it, such as legal@lumen.com · CC 2 people or · No one on CC.
- Status: decided.
- Example legal-plugin.set-always-cc.x.lena-copies-joe-and-an-outside-adviser: Given Gmail is live on legal@lumen.com; Joe is in the company; ana@outside-counsel.example is not. When Lena ticks Joe, types ana@outside-counsel.example with + Add custom email and Add, then types ana@ and Add; Omar then mails legal@lumen.com an ask. Then the summary reads legal@lumen.com · CC 2 people, and ana@ is refused with Enter a valid email address; Clavia's reply to Omar copies Joe and ana@outside-counsel.example; read back: Omar's daily digest email and an assignment email to Grace copy nobody.

#### legal-plugin.set-always-cc.r.who-is-copied-and-on-what · Any valid address may be copied, on Clavia's replies to asks in that mailbox only
**When** Clavia replies from a Gmail or Outlook plugin's mailbox to an ask sent to it, **the system shall** copy every person and address on that plugin's Always CC, any valid address, outside the company too, and **shall** copy nobody from it on a digest or assignment email.
- Status: decided.
- Example legal-plugin.set-always-cc.x.lena-copies-joe-and-an-outside-adviser: Given Gmail is live on legal@lumen.com; Joe is in the company; ana@outside-counsel.example is not. When Lena ticks Joe, types ana@outside-counsel.example with + Add custom email and Add, then types ana@ and Add; Omar then mails legal@lumen.com an ask. Then the summary reads legal@lumen.com · CC 2 people, and ana@ is refused with Enter a valid email address; Clavia's reply to Omar copies Joe and ana@outside-counsel.example; read back: Omar's daily digest email and an assignment email to Grace copy nobody.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, it calls no provider.
- **changed-while-open**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: [legal-plugin.set-always-cc.r.the-cc-picker](../part-9-settings/legal-plugin/set-always-cc.md) · Always CC holds chosen people and typed addresses, with a summary line (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: [legal-plugin.set-always-cc.r.who-is-copied-and-on-what](../part-9-settings/legal-plugin/set-always-cc.md) · Any valid address may be copied, on Clavia's replies to asks in that mailbox only (decided).
- **outside-must-not-hold**: [legal-plugin.set-always-cc.r.who-is-copied-and-on-what](../part-9-settings/legal-plugin/set-always-cc.md) · Any valid address may be copied, on Clavia's replies to asks in that mailbox only (decided).
- **outside-value**: [legal-plugin.set-always-cc.r.the-cc-picker](../part-9-settings/legal-plugin/set-always-cc.md) · Always CC holds chosen people and typed addresses, with a summary line (decided).
- **part-done**: n/a, it is one write.
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: n/a, nothing here waits on a clock.
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

None.


See also: [the legal-plugin page](../part-9-settings/legal-plugin/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
