---
slice: slice.lb-1311-name-kept-as-given
round: 1
status: done
checked: [legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-request.history.activity, legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none, legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup]
---

# Case review, round 1: slice.lb-1311-name-kept-as-given

Rows checked: 4 (2 one-way rows the book already answers, and 2 sampled two-way rows).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | wrong-door | book:part-4-requests/legal-activity/00-about.md "keeps the copy of the person it was written for" — the row copies a personal field into the thread and stays one-way; its question q.obj-lb-request-embedded-people-kept-for-ever is already answered by dec.2026-10-29.kept-for-ever-and-only-free-text-masked, so no new question is owed | no | fixed |
| r1.02 | legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup | wrong-answer | be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word" — the row's answer `keep` and its reason hold: after the change the draft's counterparty is the person's own words, and no company the lookup found goes in their place | no | fixed |
| r1.03 | legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | wrong-fact | book:part-9-settings/legal-intake-settings/00-about.md "copies nothing; personal none" — the settings row still takes no history row; the counterparty name is kept on the request, never here | no | fixed |
