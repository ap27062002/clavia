---
slice: slice.playbook-view-fallback-numbers
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb494
made_at: 2026-11-11T09:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a clause with two fallbacks reads Fallback, Fallback 2

The code below is `main` before this PR (origin/main f8cdcd4b, 2026-11-11). PR #376 (LB-494, merged
2026-11-05) already put the cards in the reference app's order and named the first fallback Fallback.

## 1. The ask
> in case 2 fallbacks, first fallback should say fallback 1

(Nishtha Sharma, QA, on LB-494 after PR #376; saved word for word in
`prd-work/pm/request-2026-11-11-lb-494-fallback-numbers.md`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-view.fallback.numbered-from-one | rule-differs | screen.playbook-view.fallback | the first fallback card always reads Fallback, the next ones Fallback 2, Fallback 3 |

Seeds: screen.playbook-view.fallback, screen.playbook-view.fallback-remove, screen.playbook-view.not-acceptable.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-view.fallback | screens/part-2-playbooks.md | changes | seed: the card's name | t.01 |
| screen.playbook-view.fallback-remove | screens/part-2-playbooks.md | changes | its tooltip is "Delete " and the card's name | t.02 |
| screen.playbook-view.not-acceptable | screens/part-2-playbooks.md | changes | its where cell still said "last card, after the fallbacks" | t.03 |
| obj-lb-playbook-clause.edit.x.fallback-2-is-deleted | part-2-playbooks/obj-lb-playbook-clause/edit.md | changes | its example names the cards | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | `positionCards` and `fallbackLabel`: the cards' order and names |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | draws the cards from `positionCards`, for the editor, the details page and the chat canvas |
| fe:review/parts/PlaybookClauseSheet.tsx | n/a | n/a | yes | the Word add-in's playbook clause sheet: its own names, already Fallback alone and Fallback 1 … with two or more |
| fe:review/logic/positionLabels.ts | n/a | n/a | yes | the Word add-in's position picker: Fallback 1 … Fallback N always (LB-263); not changed |
| fe:clavia/playbooks/downloadPlaybook.tsx | n/a | n/a | yes | the Word download: Fallback 1 … always; a file, not a screen; not changed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The first fallback card reads Fallback and the next ones Fallback 2, Fallback 3, however many there are. | screen.playbook-view.fallback | fe:clavia/playbooks/playbookModel.ts "(index === 0 ? 'Fallback' : `Fallback ${index + 1}`)" | no |
| t.02 | The bin's tooltip is "Delete " and the card's own name. | screen.playbook-view.fallback-remove | fe:clavia/playbooks/PlaybookView.tsx "() => onClause(c.id, (x) => void x.fallbacks.splice(p.index, 1))," | yes |
| t.03 | Not acceptable is the second card, before the fallbacks. | screen.playbook-view.not-acceptable | fe:clavia/playbooks/playbookModel.ts "{ kind: 'walkaway', label: NOT_ACCEPTABLE }," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the names are not kept anywhere; only the words of each fallback are | 0 |
| used-by | grep for fallbackLabel, positionCards and clauseWordings in app/src | 2 |
| history | the names write nothing | 0 |
| timer | none | 0 |
| shared-code | `fallbackLabel` is now used by the playbook page and the Word add-in's clause sheet | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | PlaybookClauseSheet | `fallbackLabel` | playbookModel.ts | nothing: the sheet already named them this way, now through the same rule | screen.playbook-view.fallback | fe:review/parts/PlaybookClauseSheet.tsx "label: fallbacks.length > 1 ? `Fallback ${String(index + 1)}` : POSITION_FIELD_LABEL.fallback," |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.playbook-view.fallback | before: Fallback, then Fallback 2 to Fallback 4 (the reference app's); now Fallback 1, Fallback 2 … with two or more | Fallback, Fallback 2 | book-wrong |

## 7. Already true?
Answer: no
- The order is true since #376 (t.03). The names follow the reference app, which QA overruled for two or more (d.01): a book miss, fixed first in the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. Only words on screen; nothing kept changes.
