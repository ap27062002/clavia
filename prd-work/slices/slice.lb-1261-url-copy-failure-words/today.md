---
slice: slice.lb-1261-url-copy-failure-words
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1261-reader
made_at: 2026-11-29T18:35:00Z
status: draft
slice_kind: bug
---

# Today: a copy in the Publish dialog's URL row says nothing when the clipboard cannot be reached

The code was read on origin/main (9f4621e8a).

## 1. The ask
> A lawyer presses the copy icon in the Publish dialog's URL row with the clipboard refused; the icon stays on Copy link and no message anywhere says the copy failed, where the Share dialog's own Copy Link says "Could not reach the clipboard."

Atlas LB-1261, from the automated QA run of 2026-11-28, case qa.ui.playbooks-publish.url-clipboard-fails,
severity Normal, Type Bug, Dev Category UI. Decided by engineering (Harshal Kotti, 2026-11-29): option A,
a refused write says "Could not reach the clipboard.", the Share dialog's own words.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.url-field.copied-copy-link.lb-1261 | rule-differs | screen.url-field.copied-copy-link | the URL row's copy passes an empty say, so a refused clipboard write says nothing and the icon just stays on Copy link |
| rule-differs:screen.url-field.lb-1261 | rule-differs | screen.url-field | the same: the row's copy reports nothing when the write is refused |
| rule-differs:feat.playbooks-publish.step.copy-link.lb-1261 | rule-differs | feat.playbooks-publish.step.copy-link | the same: the copy step reports nothing when the write is refused |

Seeds given to find_touched.py: screen.url-field.copied-copy-link, screen.url-field, feat.playbooks-publish.step.copy-link (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.url-field.copied-copy-link | screens/part-2-playbooks.md | changes | seed; the row's copy reported nothing on a refused write, and the decision gives it the Share dialog's words, so the row's own text and the dialog's Error case change | t.01, t.02 |
| screen.url-field | screens/part-2-playbooks.md | reads | seed; the row the copy sits at the end of; its own words are unchanged | t.01 |
| feat.playbooks-publish.step.copy-link | part-2-playbooks/feature-playbooks-publish.md | reads | seed; the step is "puts the link on the clipboard and writes nothing", which the fix does not change — only what a refused write says | t.01 |
| obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the rule whose helper `copyPlaybookLink` this row calls; it already says the words the copy says ("Link copied.", or that the clipboard could not be reached) and is not changed | t.02 |
| screen.share-playbook-dialog.copy-link | screens/part-2-playbooks.md | reads | added by reader: the sibling copy whose words the decision adopts, toast on a refused write | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | the Publish dialog; `UrlField`'s copy calls `copyPlaybookLink` with an empty callback — the code this slice changes |
| fe:data/playbookAccess.ts | n/a | n/a | yes | `copyUrl`, `copyPlaybookLink`, `LINK_COPIED` and `CLIPBOARD_FAILED`: the one home of the words and of what a refused write says |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: the Share dialog's own copy, the sibling whose words the decision adopts |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The URL row's copy calls `copyPlaybookLink` with an empty callback, so a refused clipboard write says nothing anywhere and the icon stays on Copy link; the comment said a failure says nothing. | screen.url-field.copied-copy-link | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (await copyPlaybookLink(copyName, () => {})) setCopied(true)" | no |
| t.02 | `copyUrl` says `LINK_COPIED` when the write lands and `CLIPBOARD_FAILED` ("Could not reach the clipboard.") when it is refused, through the `say` the caller passes; `copyPlaybookLink` is that helper. | screen.url-field.copied-copy-link | fe:data/playbookAccess.ts "say(CLIPBOARD_FAILED)" | yes |
| t.03 | The Share dialog's own Copy Link writes the clipboard itself and toasts "Could not reach the clipboard." on a refusal; the tick marks only a copy that landed. | screen.share-playbook-dialog.copy-link | fe:clavia/playbooks/playbookRowDialogs.tsx "() => toast('Could not reach the clipboard.')" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; a copy puts text on the clipboard and writes no row | 0 |
| used-by | grep app/src for copyPlaybookLink: exactly two callers, this dialog's URL row and the Playbooks list's `copyRowLink`, which already passes a `say` | 0 |
| history | the copy writes nothing, so it writes no history row | 0 |
| timer | the tick's own timeout clears the icon after 3 s; it does not read the failure | 0 |
| shared-code | grep app/src for CLIPBOARD_FAILED: the one home is playbookAccess.ts; the Share dialog spells its own copy of the words at its call site and is not changed by this slice | 0 |
| copy | grep app/src for "Could not reach the clipboard.": playbookAccess.ts (the constant) and playbookRowDialogs.tsx (the Share dialog's literal); the latter keeps its own words, unchanged | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the copy stores nothing and no other code reads what it says.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.url-field.copied-copy-link | the copy puts the playbook's link on the clipboard and writes nothing, and the dialog's Error case names only a refused publish | a refused clipboard write says nothing at all: the row passes an empty callback to the helper, and the icon stays on Copy link with no message | missing-in-book |

d.01 is a code error: the book row was silent on the refused write, and the decision
(dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard) gives the row the Share
dialog's own words. The code follows it; nothing the row says today is made wrong.

## 7. Already true?
Answer: no
- t.01: the URL row's copy says nothing on a refused write; t.02 and t.03 show the words and the
  sibling that already has them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the decision is engineering's, taken 2026-11-29, and nothing is stored, sent or deleted by a copy.
