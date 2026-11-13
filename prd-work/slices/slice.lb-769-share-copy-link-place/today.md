---
slice: slice.lb-769-share-copy-link-place
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb769
made_at: 2026-11-13T17:30:00Z
status: draft
slice_kind: bug
skill_version: git:a264ba28 files:829bc25f
---

# Today: where the Share dialog's Copy Link sits

The code below is `main` (origin/main, bf532598). "Book says" is the row as it was on main before this change.

## 1. The ask
> Playbooks publish | Set audience | Share “<name>” › Share “<name>” | Copy Link sits in the Share dialog's header, not its foot

(Atlas LB-769, made by the gaps step from the book row screen.share-playbook-dialog.copy-link; no person reported it.)

> fix the book, keep the code

(Sujal Aggarwal, in chat, 2026-11-13.) The book row said the dialog's header; the code, the prototype and the app's Share Chat dialog put Copy Link in the foot. The gap row is closed as `dropped` in `prd-work/gaps/done/part-2-playbooks-10.json`: the book was wrong, not the code.

Seeds given to find_touched.py: screen.share-playbook-dialog.copy-link.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.share-playbook-dialog.copy-link | screens/part-2-playbooks.md | changes | seed: its where cell named the header | t.01, t.02, t.03 |
| screen.share-playbook-dialog.publish | screens/part-2-playbooks.md | changes | added by reader: the hunt for the same miss found its where cell wrong in the same dialog (sm.107) | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: SharePlaybookDialog draws the header, the body and the foot of both steps |
| fe:clavia/chat/ShareChat.tsx | n/a | n/a | yes | added by reader: the chat's Share dialog, the same Copy Link button in its foot; not changed |
| proto:src/artifacts.js | n/a | n/a | yes | added by reader: the prototype's publish dialog, Copy link in the foot of both steps; a screens source |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On the invite step, Copy Link is the first item of the foot, at its left; Cancel and Invite sit in the foot's right end. | screen.share-playbook-dialog.copy-link | fe:clavia/playbooks/playbookRowDialogs.tsx "<span className=\"sh-foot-end\">" | no |
| t.02 | On the first step, the foot holds Copy Link and nothing else. | screen.share-playbook-dialog.copy-link | fe:clavia/playbooks/playbookRowDialogs.tsx "<footer className=\"sh-foot\">{copyBtn}</footer>" | no |
| t.03 | The header of both steps holds the title and, on its right, only Close; Copy Link is not in it. | screen.share-playbook-dialog.copy-link | fe:clavia/playbooks/playbookRowDialogs.tsx "<div className=\"sh-head-act\">{closeBtn(close)}</div>" | no |
| t.04 | On a draft, Publish sits in a Not published yet band at the top of the first step's body, above the Invite people field and the People with access list, not among the people. | screen.share-playbook-dialog.publish | fe:clavia/playbooks/playbookRowDialogs.tsx "<div className=\"sh-stale\">" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the control writes nothing; it puts a link on the clipboard | 0 |
| used-by | grep copyBtn and sh-copy in app/src: the playbook Share dialog and ShareChat each draw their own | 0 |
| history | Copy Link writes no history row | 0 |
| timer | none: the tick on the button lasts 3 seconds and stores nothing | 0 |
| shared-code | the .sh-foot and .sh-copy styles in clavia.css are shared with ShareChat; no code changes, so nothing breaks | 0 |
| copy | the prototype's publish dialog is the screens source the row now also quotes | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.share-playbook-dialog.copy-link | Copy Link sits in the dialog's header | it sits at the left of the invite step's foot | wrong-fact |
| d.02 | t.02 | screen.share-playbook-dialog.copy-link | Copy Link sits in the dialog's header | it is the only item of the first step's foot | wrong-fact |
| d.03 | t.03 | screen.share-playbook-dialog.copy-link | Copy Link sits in the dialog's header | the header holds only the title and Close | wrong-fact |
| d.04 | t.04 | screen.share-playbook-dialog.publish | Publish sits in the people with access, on a draft | it sits in a band above Invite people and the people with access | wrong-fact |

## 7. Already true?
Answer: yes
- The code already does what the fixed rows say (t.01, t.02, t.03, t.04). The book was wrong (d.01 to d.04), so the slice holds only the book fix; nothing is built and no decide-cases runs.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the place of a button is a two-way door, and Sujal Aggarwal decided it in chat on 2026-11-13.
