---
id: chg.2026-12-03.slack-signing-secret
kind: change
title: The Slack connection holds the workspace's Signing Secret, so an unsigned call to its request URLs is refused
status: open
---

# The Slack connection holds the workspace's Signing Secret, so an unsigned call to its request URLs is refused

## 1. Why
LB-1052 sat in PM Todo asking the Slack setup to show an Interactivity URL, two shortcut Callback IDs
and a box for the workspace's Signing Secret, on Deployments › Slack. Two of those three were already
settled and the screen was already gone, so most of that ticket needed no answer at all:

- **The screen it names no longer exists.** `dec.2026-12-02.plugins-under-connections` replaced the
  Deployments screen with Settings › Plugins, and `screen.deployments.slack-steps` is already marked
  "gone, not built" on `prd/screens/part-9-settings.md`. LB-1052 was filed by hand on 24 November and
  the 2 December request overtook it.
- **The Interactivity URL already has a home.** Nishtha Sharma's request of 2026-12-02 puts it on page
  2 of the Slack connection form with a copy button, which is
  `legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste`, already `decided`.
- Apoorva Ankit confirmed both on 2026-12-03: the work "is already being built under settings named
  plugin". No rule changed for either, so neither carries an answer row.

**What was left was a hole.** The request URLs are reachable addresses that
`legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret` says carry nothing secret, and
no rule anywhere in part 9 checked that a call arriving on one came from Slack. The connection form's
fourth field is Slack's **Client Secret**, an OAuth credential that cannot verify a payload signature;
only the **Signing Secret** can. So the form as specified on 2 December could not have refused an
unsigned call however carefully it was built, and what arrives on that URL is a press on Clavia's
buttons and a submission of the Slack request form. Put to Apoorva Ankit on a card with that cost
spelled out, she chose to add the field.

**One thing is left open on purpose.** The two shortcut Callback IDs still have no home. That is
`q.legal-intake-settings-slack-the-shortcut-callback-ids`, a `two-way` door whose default is page 2
beside the URLs, so no dev waits on it.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-12-03.the-slack-connection-holds-the-signing-secret | added | decisions/dec.2026-12-03.the-slack-connection-holds-the-signing-secret.md | her one-way answer of 2026-12-03 |
| legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused | added | part-9-settings/legal-intake-settings/connect-slack.md | a call on a request URL is checked against the Signing Secret and refused when it does not hold |
| q.legal-intake-settings-slack-the-connection-holds-the-signing-secret | added | part-9-settings/legal-intake-settings/connect-slack.md | the question she answered, `status: answered` |
| q.legal-intake-settings-slack-the-shortcut-callback-ids | added | part-9-settings/legal-intake-settings/connect-slack.md | where the two Callback IDs are shown; two-way, with a default |
| legal-intake-settings.connect-slack.r.the-connection-form | changed | part-9-settings/legal-intake-settings/connect-slack.md | five fields, not four; Signing Secret added and held on the connection; names the new decision |
| ans.q.legal-intake-settings-slack-the-connection-holds-the-signing-secret | added | data/answers.json | her answer row, 2026-12-03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.slack-signing-secret
decisions: [dec.2026-12-03.the-slack-connection-holds-the-signing-secret]
added: [legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused, q.legal-intake-settings-slack-the-connection-holds-the-signing-secret, q.legal-intake-settings-slack-the-shortcut-callback-ids, dec.2026-12-03.the-slack-connection-holds-the-signing-secret]
changed: [legal-intake-settings.connect-slack.r.the-connection-form]
removed: []
why: pm:answers.md "the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled"
```
