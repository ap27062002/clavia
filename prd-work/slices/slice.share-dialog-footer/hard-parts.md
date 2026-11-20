---
id: hard-parts.slice.share-dialog-footer
kind: hard-parts
slice: slice.share-dialog-footer
change: chg.2026-11-20.share-dialog-footer
status: done
---

# Hard parts: slice.share-dialog-footer

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (none; the PM team is the reference) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.shared-rule-reaches-publish-too | `.sh-card-pub .sh-foot` is read by all 4 `sh-card-pub` dialogs, including Publish Playbook, not only the 3 named in the PR | a later edit by selector name alone could change Publish Playbook's footer without meaning to; today it is saved only because `.pbp .pbp-foot` is more specific | code.1 | fe:clavia/clavia.css ".sh-card-pub { max-width: 560px; }" | dropped: this change adds, changes and removes no row (chg.md); it is a fact about the shared selector worth a comment at the rule itself, not a decision this slice or any book row needs to make | dropped |
| hp.only-child-depends-on-dom-shape | the new right-alignment depends on the main-step footer having exactly one DOM child | a future wrap of `copyBtn` (a tooltip, a badge) in any of the 3 dialogs would silently drop the right-alignment, with no test failing | code.2 | fe:clavia/chat/ShareChat.tsx "foot = copyBtn" | dropped: no code change is proposed here; this is a note for whoever next touches one of these three footers, not a decision for this slice | dropped |
| hp.matches-published-look-only | the match is to Publish Playbook's *published* state (border shown); its pre-publish state has no border | nobody wrote down, in the PR or the book, that the published look is the one being copied, rather than the pre-publish one | code.3 | fe:clavia/playbooks/PublishPlaybookDialog.tsx ".pbp .pbp-foot.is-published { border-top: 1px solid var(--line-soft); }" | dropped: a look choice below the level of detail the book's screen rows carry for any dialog in this app (chg.md section 1); not a question for the PM | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field is touched |
| Scale and read limits | does not apply: finders/scale.md found no relevant limit |
| Abuse | does not apply: no input or write is added |
| Who may do it | does not apply: no action or control changes who may do it |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: no link is touched |
| History that must survive a delete | does not apply: no history row is touched |
| People part way through | does not apply: no run, queue or membership is touched |
| Different behaviour per kind | hp.matches-published-look-only (Publish Playbook's published vs pre-publish look) |
| Two things at the same time | does not apply: a CSS rule has no concurrency |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data moves |
