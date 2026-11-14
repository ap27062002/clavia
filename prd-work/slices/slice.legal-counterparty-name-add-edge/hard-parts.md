---
id: hard-parts.slice.legal-counterparty-name-add-edge
kind: hard-parts
slice: slice.legal-counterparty-name-add-edge
change: chg.2026-11-14.legal-counterparty-name-add-edge
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Hard parts: slice.legal-counterparty-name-add-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 1 |
| reference | the reference product docs (none: this app has no reference_docs) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.add-page-says-not-built | `legal-counterparty-name.add`'s own page prose says "Nothing of this is built yet.", but this slice found the drafts-join-on-submit and spaces-trim rules already live in code | a reader of the page would wrongly think no code backs these two edge rules | book.1 | prd/part-6-vault/legal-counterparty-name/add.md "Nothing of this is built yet." | dropped: write-back (S9) updates the action's `ours` status once this slice's gap rows close; no `cases.md` row, question or proof applies here | dropped |
| hp.blank-counterparty-errors-not-silent | the shared `op: 'counterparty'` node answers a blank/all-spaces value with `error: 'Enter a counterparty name.'`, not a silent no-op; the rule says a blank name "adds nothing", with no mention of an error | the only live caller today (the Repository document page's `commit()`) already stops blank from reaching this node, so the error is unreachable today (UAT evidence: "only spaces: nothing saved, no message"); but 3 more starters of this same action (`legal-repository-document.add`, `legal-activity.legal-intake-update-field`, `legal-intake-settings.legal-intake-create-request`) are `ours: no-code-yet` and may call this same node without a matching guard | code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (!val) return out(error: 'Enter a counterparty name.')" | out of slice: slice.legal-counterparty-name-add-intake-caller (the slice that builds the next caller of `legal-counterparty-name.add` must check this node's blank-value error path matches the rule's silent "adds nothing", or add its own trim-and-no-op guard like the Repository document page's) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: this change stores no field and no table shape; a counterparty name is still one trimmed string, no JSON, no id-where-a-name-is-needed |
| Scale and read limits | does not apply: limits.md found no read limit in the touched code; see finders/scale.md |
| Abuse | does not apply: no screen or API lets a caller skip the frontend guard today; the one gap found (hp.blank-counterparty-errors-not-silent) is about a future caller, not abuse of this one |
| Who may do it | does not apply: `legal-counterparty-name.add` runs inside 4 starter actions that each check their own who-may; this change does not touch who-may |
| How it reaches people | does not apply: this action shows nothing on a screen and sends nothing to anyone (legal-counterparty-name.add.k.outside: "n/a: nothing is sent out of it") |
| Links to other things | does not apply: a counterparty name holds no id and no link, and no link's "depends on" names its field (legal-counterparty-name.add, section 4: "None: the action changes no link") |
| History that must survive a delete | does not apply: no hard part found; the one required grid row (history) is answered `keep`, since `legal-counterparty-name.history.none` already says no history row is written and this change does not add one |
| People part way through | does not apply: `legal-counterparty-name.add`'s thing has no part-way state and no reach row names one |
| Different behaviour per kind | does not apply: this action edits no list of kinds |
| Two things at the same time | does not apply: the only same-time race on this action, `legal-counterparty-name.add.r.two-near-names-at-once`, is a decided edge rule the change note does not name, and this change touches neither its code nor its text |
| A trigger or timer that runs twice | does not apply: nothing here is a trigger or timer; the action runs once, synchronously, inside the record's own save |
| Old data and the move to the new rule | led to hp.add-page-says-not-built: the book's own prose is the stale thing, not a stored row |
