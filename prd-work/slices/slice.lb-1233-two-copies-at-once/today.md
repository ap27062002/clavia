---
slice: slice.lb-1233-two-copies-at-once
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb1233
made_at: 2026-11-30T17:20:00Z
status: draft
slice_kind: bug
---

# Today: two copies of one playbook at once, the second fails

The code was read on the live QA version of `LB | playbook.duplicate` (6ae185aef0959a6e5a716110),
saved version 26, whose code is the same as the deployed one (definition 25). The repo export on
main was version 17, from a 23 Nov refresh.

## 1. The ask
> Two copies of one Playbook at once: the second fails

(Atlas LB-1233, Dev Blocked, under the QA run LB-1123. The classifier's finding: the run reads the
keys in use (n_gnyss) and then creates (n_jp0zf); two runs at once pick the same key and the second
fails with the platform's E11000 duplicate key error.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once.lb-1233 | rule-differs | obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once | both runs pick the same key; the second create fails and the second copy is lost |

Seeds: obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | reads | seed; decided by the PM: the second copy takes the next free key, with -2, so both exist | t.01, t.02 |
| obj-lb-playbook.lb-playbook-duplicate.x.two-copies-at-once | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | reads | the rule's example: nda-copy and nda-copy-2 | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json | 26 (live QA) | 17 | yes | reads the keys in use, plans the key in Groovy, then creates the playbook, its clauses and its version 1 row |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The plan picks the first free key from the keys it read; nothing reads again after. Two runs at once read the same keys, pick the same key, and the second create fails on the primary key (reproduced on QA in the test lane of a temporary copy of the automation, harness 6b0dacc6c7327230106769bf run 6b0dad53c7327230106c99f6, node n_jp0zf: duplicate key error code 11000). | obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "while (usedKeys.contains(newKey) && suffix < 200) {" | no |
| t.02 | The key read took every playbook, at most 500, and refused when there were more. QA holds more than 500 playbooks, so every copy on QA was refused with "There are more than 500 playbooks, so a free key cannot be chosen safely here." (test lane on a copy, run 6b0dacd7c732723010681702). Version 29 reads only look-alike keys and words the cap for them. | obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "More than 500 playbooks have a key like the copy would take" | no |

## 5. Bug class
Code error: the book's rule is decided (PM, by delegation) and the code did not follow it; the book
already wrote it as "a gap to prove". Found by the book (gap row
rule-differs:obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once) and by a QA run. Fix in
the automation only: wrap the create in a try; on failure read the keys that start with the copy's
key again, count the lost key as taken, and create the copy, its clauses and its version 1 under the
next free key, once; a second failure or no free key answers "Refused: …" in our own words with
nothing written. Brother fixed with it (t.02): the key reads take only the keys that start with the
copy's key, so the 500 cap counts look-alike keys only.
