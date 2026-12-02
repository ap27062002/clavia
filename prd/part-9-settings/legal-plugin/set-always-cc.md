---
id: legal-plugin.set-always-cc
kind: action
thing: legal-plugin
verb: update
title: Choose who is always copied on replies from an intake mailbox
feature: feat.intake-channels.scope.plugin-page
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-always-cc]
started_by: []
touches: []
writes_fields: [legal-plugin.f.always-cc]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Choose who is always copied on replies from an intake mailbox

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-set-always-cc.md](../../answers/legal-plugin-set-always-cc.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). On a live Gmail or Outlook plugin's page, under Intake inbox, a
legal admin chooses people and addresses who are always copied on Clavia's replies to asks sent to
that mailbox (dec.2026-12-02.always-cc-takes-any-address-on-intake-replies).

## 2. Rules

#### legal-plugin.set-always-cc.r.the-cc-picker · Always CC holds chosen people and typed addresses, with a summary line
**When** a legal admin opens Always CC on a live Gmail or Outlook plugin, **the system shall** show the connected mailbox as a chip, the chosen people and addresses as chips each with ×, Select people when none is chosen and Add more otherwise, an open list of checkbox rows (avatar, name, email) with + Add custom email at its foot, which becomes an email box with Add, refusing an invalid address with Enter a valid email address, and a summary line under it, such as legal@lumen.com · CC 2 people or · No one on CC.

```rule
id: legal-plugin.set-always-cc.r.the-cc-picker
ears: event
uses: [legal-plugin.f.always-cc, legal-plugin.f.mailbox]
cases: [empty-input, outside-value]
states: [legal-plugin.s.live]
level: main
status: decided
decision: dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
questions: []
examples: [legal-plugin.set-always-cc.x.lena-copies-joe-and-an-outside-adviser]
sources:
  - pm:request-2026-12-02-settings-plugins.md "The connected mailbox as a chip."
  - pm:request-2026-12-02-settings-plugins.md "Always CC picker: chips for chosen people, each with ×"
  - pm:request-2026-12-02-settings-plugins.md "The open list shows checkbox rows (avatar, name, email). At its foot, + Add custom email turns into an email input with Add"
  - pm:request-2026-12-02-settings-plugins.md "A summary line under it:"
```

#### legal-plugin.set-always-cc.r.who-is-copied-and-on-what · Any valid address may be copied, on Clavia's replies to asks in that mailbox only
**When** Clavia replies from a Gmail or Outlook plugin's mailbox to an ask sent to it, **the system shall** copy every person and address on that plugin's Always CC, any valid address, outside the company too, and **shall** copy nobody from it on a digest or assignment email.

```rule
id: legal-plugin.set-always-cc.r.who-is-copied-and-on-what
ears: event
uses: [legal-plugin.f.always-cc]
cases: [outside, outside-must-not-hold]
states: []
level: main
status: decided
decision: dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
questions: []
examples: [legal-plugin.set-always-cc.x.lena-copies-joe-and-an-outside-adviser]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Any address, intake only (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "any valid address, outside the company included; copied on Clavia's replies to asks in that mailbox, not on digest or assignment emails"
```

This is a privacy door, and she took it: an outside adviser on Always CC reads every reply Clavia
sends from that mailbox, with what it says about a contract
(dec.2026-12-02.always-cc-takes-any-address-on-intake-replies). The replies are the ones of
legal-request.reply-to-mail-ask, legal-request.post-request-created-message and the other mail
replies of Intake; the digest and assignment emails are not (legal-request.send-daily-digest,
legal-activity.tell-the-assignee).

## 3. Examples

```example
id: legal-plugin.set-always-cc.x.lena-copies-joe-and-an-outside-adviser
rules: [legal-plugin.set-always-cc.r.the-cc-picker, legal-plugin.set-always-cc.r.who-is-copied-and-on-what]
case: outside
states: [legal-plugin.s.live]
given:
  - Gmail is live on legal@lumen.com; Joe is in the company; ana@outside-counsel.example is not
when: Lena ticks Joe, types ana@outside-counsel.example with + Add custom email and Add, then types ana@ and Add; Omar then mails legal@lumen.com an ask
then:
  - the summary reads legal@lumen.com · CC 2 people, and ana@ is refused with Enter a valid email address
  - Clavia's reply to Omar copies Joe and ana@outside-counsel.example
  - read back: Omar's daily digest email and an assignment email to Grace copy nobody
proof: none
```

## 4. Ripple
None: the copied people are addresses, not records of this app.

## 5. People part way through
None: a change reaches the next reply; a reply already sent is not sent again.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.set-always-cc.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-always-cc.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.set-always-cc.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.set-always-cc.k.outside | outside | legal-plugin.set-always-cc.r.who-is-copied-and-on-what |
| legal-plugin.set-always-cc.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-always-cc.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-always-cc.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.set-always-cc.k.empty-input | empty-input | legal-plugin.set-always-cc.r.the-cc-picker |
| legal-plugin.set-always-cc.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.set-always-cc.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.set-always-cc.k.outside-value | outside-value | legal-plugin.set-always-cc.r.the-cc-picker |
| legal-plugin.set-always-cc.k.outside-must-not-hold | outside-must-not-hold | legal-plugin.set-always-cc.r.who-is-copied-and-on-what |
| legal-plugin.set-always-cc.k.part-done | part-done | n/a: it is one write |
| legal-plugin.set-always-cc.k.call-fails | call-fails | n/a: it calls no provider |
| legal-plugin.set-always-cc.k.changed-while-open | changed-while-open | legal-plugin.r.only-a-legal-admin |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: Intake inbox; Always CC; Select people; Add more; + Add custom email; Add; Enter a valid email address; CC 2 people; No one on CC.

## 8. Open questions
None: the doc and her answers settle this action.
