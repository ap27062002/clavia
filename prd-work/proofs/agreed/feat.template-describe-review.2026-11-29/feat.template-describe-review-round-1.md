---
id: proof-review.template-describe.round-1
kind: proof-review
slice: feat.template-describe
feature: feat.template-describe
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-describe, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-describe --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 3 rows, all `draft`. The slice asks rows for 2 rules: legal-template.describe.r.makes-one-draft-template and legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one. Describe is built by its own slice; each row is judged on whether a wrong build of Describe still passes, and whether it runs as written. States: screen.create-template-page names this feature's row for normal, empty and error (notes.txt refused, Send off before typing), n/a for deleted-item with a real reason (the page reads no record), and the long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths (600-character ask, 14 files of 120 characters, at 1280 px and 390 px, measured in the browser); all hold.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 5 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-describe-a-fast-typed-ask-makes-one-draft-the-person-owns-shared-with-no-one | two templates from one run; the name falls back to the type; a key dropped in the typed ask; Clavia adds a Legal Admin to the share list; the template stored with empty wording and no version row v1, the list's v1 read from the template row | the ask is typed without a pause at 85 characters; cut at 'for' the rule gives a 67-character Name, read whole from the hover after a reload. 0 rows start with <tag> before, so 'exactly 1' is the run's own. The share list must hold only actor.lawyer. But no part reads the wording, the fields or a legal-template-version row, so a build that saves a template row with Draft, version 1, a name and a description and nothing else passes (pr1.01) | yes: a template with no wording and no v1 version row passes | fix |
| proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | on reconnect, Try again shows though a template was made; Try again makes a second; the chat never reads the conversation again; empty wording and no version row (as row 1) | the browser goes offline for 20 seconds when a working step starting 'Drafted' shows, then online; the chat is reloaded. But nothing makes the template be stored while the browser is offline: if the save lands after it is online, the live reply shows the card, so a build with no read-again on reconnect passes (pr1.04). The 'none was made' branch with Try again is never reached (pr1.05). Wording and version not read (pr1.02) | yes: a chat with no read-again passes when the save lands after the reconnect | fix |
| proof.tpl-turn-a-redline-into-a-template-from-its-suggestion-makes-one-draft-in-that-chat | 'Turn it into a template' opens a new chat; the template keeps a new chat as its conversation; empty wording and no version row | the redline setup is made by actor.lawyer in C1, shared with no one, and 0 templates have C1 before. The suggestion is pressed in C1, so 'no new chat' and 'conversation C1' are forced. Wording and version not read (pr1.03) | yes: a template with no wording and no v1 version row passes | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-describe-a-fast-typed-ask-makes-one-draft-the-person-owns-shared-with-no-one | weak-expected | the rule stores the template 'with its wording and fields', at v1, Created and Last updated now; no part reads the wording, the fields, a legal-template-version row or the two dates, so a template row with no wording and no version row passes | add stored: the template's wording (blocks) is not empty; exactly 1 legal-template-version row for it, number 1, made by actor.lawyer, whose wording and fields equal the draft's; Created on and Last updated fall between the Send and the end of the reply; fail if: the wording is empty or no v1 version row exists | yes |
| pr1.02 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | weak-expected | brother of pr1.01: no part reads the wording, the fields or the v1 version row | the same stored parts as pr1.01 | yes |
| pr1.03 | proof.tpl-turn-a-redline-into-a-template-from-its-suggestion-makes-one-draft-in-that-chat | weak-expected | brother of pr1.01: no part reads the wording, the fields or the v1 version row | the same stored parts as pr1.01 | yes |
| pr1.04 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | wrong-build-passes | going offline for 20 seconds at the 'Drafted' step does not force the rule's case, a template stored while the chat has lost its connection; if the save lands after the browser is online, the live reply shows the card, and a build that never reads the conversation again on reconnect passes | keep the browser offline until the test's own read of the store holds 1 legal-template row with this chat as its conversation (look every 5 seconds, up to 5 minutes), then set it online; the expected stays | yes |
| pr1.05 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | missing-proof | the rule's 'only if none was made does the step show as failed with Try again, and Try again goes on from the failed step and never makes a second template' is reached by no row | add a row where the build's save call fails once (a network rule answers it with a 500 once, if the save goes from the browser), so none is made; expected: the step shows as failed with Try again; after Try again, exactly 1 template has the chat as its conversation and the plan and question answers are not asked again; if no test can make the save fail, write it as a gap for write-prd | yes |
| pr1.06 | every row | not-runnable | the setup picks Edit in Clavia in Settings › Templates as actor.legal-admin when it is not picked, a second role, with no 'needs a second test user'; earlier reviews accepted these words (feat.templates-library, pr3.72) | say 'needs a second test user (actor.legal-admin) when the mode is not Edit in Clavia', or stop the run as blocked when M0 is not Edit in Clavia | no |
