---
slice: slice.settings-add-in-download
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, 2026-11-16; wrote no decision and no question of this slice)
---

# Decision review, round 1: slice.settings-add-in-download

Two decisions: dec.2026-11-16.the-add-in-card-downloads-the-add-in-file (one-way, person Harshal Kotti) and dec.2026-11-16.the-add-in-file-is-made-only-over-https (two-way, agent lb-addin-download-builder).

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 9 |
| two-way doors re-tested | 1 |
| pre-mortems written | 2 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-16.the-add-in-card-downloads-the-add-in-file | no: the file is built in the browser (addInDownload.ts "Nothing is read from or written to the backend"); no row, no shape | no: a person who installed an older file keeps it; the same ADDIN_ID makes a newer file replace it | no: nothing kept, nothing erased | no: the file goes to the presser's own computer only | no | no: the file holds the app's own address and a fixed add-in Id; the presser is already on that address | yes: it says who may press Download (anyone signed in) |
| dec.2026-11-16.the-add-in-file-is-made-only-over-https | no | no | no | no | no | no | no: it turns the button off for every person alike on a non-https page; it grants or removes no right |

Both rows match the maker's door_tests (first: 6 no, permissions yes; second: 7 no). No `wrong-door`.

## Quotes opened
- pm:answers.md "anyone signed in may download the add-in file from the Add-In card": present, row q.office-add-in-who-may-download. pm:request-2026-11-16-addin-download.md "Instead of install button, make it download button" and "when I hit the download button, an XML file pointing to the extension should get called": present, word for word.
- fe:clavia/settings/addInDownload.ts "download: 'Download',", "notHttps: 'The add-in file can only be made from the deployed app.',", "export const ADD_IN_FILE_NAME = 'clavia-word-add-in.xml'", "Nothing is read from or written to the backend", "export function downloadAddInFile(", "a.download = ADD_IN_FILE_NAME": all present. fe:word/wordManifest.js "export function buildWordManifest(appUrl) {", "if (url.protocol !== 'https:') return { ok: false, reason: NOT_HTTPS }", ADDIN_ID line: present. app/scripts/word-manifest.mjs refuses non-https ("Office loads add-ins over https only"), so keeps_today holds.

## Do the person's words support the pick?
- **What the button does: yes.** His words ask for Download and an XML file pointing to the extension; reading that as the Office manifest for this app's own address is a fair reading, and the request page says so openly.
- **Who may press it: no, it is an inference.** His words, as saved in the request, name no actor. The answers row's own sentence "anyone signed in may download the add-in file from the Add-In card" is the agent's summary, not his words; the request page shows the step ("The button is on everyone's Settings today, and his words keep it there"). Compare q.skill-who-may-add-change-delete, whose row quotes his own who-words ("any user would be able to add"). The reference quote exists, but it quotes the agent, so a one-way permissions door rests on an agent reading.
- The tab's own who-may question, q.settings-app-who-may-change-each-tab, is open and owned by Apoorva Ankit. may_change_if covers her picking legal admins, so this is not a conflict today, but the one-way part of this decision should be confirmed by a person in words that name the actor.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-16.the-add-in-card-downloads-the-add-in-file | over-reach | the pick "anyone signed in may press it" is a one-way permissions door. His saved words ("Instead of install button, make it download button. And when I hit the download button, an XML file pointing to the extension should get called.") name no actor; the quoted answer words are the agent's summary. Fix: put q.office-add-in-who-may-download to Harshal Kotti as a card (or in chat) and save his own words naming who may press it, then requote; or mark the who-may half `unknown` until he answers | yes | fixed |
| rv1.02 | dec.2026-11-16.the-add-in-file-is-made-only-over-https | gap | the only guard is the protocol. An https address that is not the deployed app (a tunnel, a preview host, an alternate internal host) still saves a file pointing at that address, and the line "can only be made from the deployed app" then over-states what the check does. Low harm, two-way: note it in the rule's text or may_change_if | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-16.the-add-in-card-downloads-the-add-in-file went wrong because Apoorva Ankit answered q.settings-app-who-may-change-each-tab with "every one of the three is a legal admin's", and a requester still pressed Download through a rule recorded as a person's decision he never spoke to. Guarded: partly; may_change_if names that question, but rv1.01 must be fixed so the who-may half has a person's own words.
- It is 3 months later and dec.2026-11-16.the-add-in-file-is-made-only-over-https went wrong because someone pressed Download on an https tunnel or alternate host, sent the file round, and Word pointed at an address that later died. Guarded: no; see rv1.02.

## Verdict
- dec.2026-11-16.the-add-in-file-is-made-only-over-https: stands (rv1.02 is non-blocking).
- dec.2026-11-16.the-add-in-card-downloads-the-add-in-file: the button half stands; the who-may half does not stand until rv1.01 is fixed.

## Maker's reply (2026-11-16)
- rv1.01: the answers row and the request now say plainly that the who-may half came with the request in the same session, relayed to the building agent, and not in a sentence of Harshal Kotti's own. The ticket asks him to confirm it in his words; until then the PR is not merged.
- rv1.02: kept as a note. The check is https only; a short-lived https preview would make a file for that address. Left as is (two-way).

## Closed (2026-11-16)
- rv1.01: fixed. Asked "PR #738 (Add-in Download): who may press Download?", Harshal Kotti chose "Anyone signed in" himself. Saved in prd-work/pm/answers.md (q.office-add-in-who-may-download) and as a follow-up in prd-work/pm/request-2026-11-16-addin-download.md; the decision and the rule now quote his pick. The who-may half stands.
