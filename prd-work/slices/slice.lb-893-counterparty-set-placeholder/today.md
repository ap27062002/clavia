---
slice: slice.lb-893-counterparty-set-placeholder
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: feature
---

# Today: an empty Counterparty showed a link, not the "Set" placeholder every other field uses

The code was read on branch fix/lb-893-counterparty-set-placeholder, merge base origin/main 903e41d9.

## 1. The ask
> Atlas LB-893 (Hitansh Chandra, PM), "Counterpart Field Empty - UI Handling": "Currently the no
> counterparties view looks like the following (incorrect) ... It should currently be like other
> fields -> Set placeholder (greyed out), on clicking a free form like how its currently can
> appear where they can edit and add counterparty"

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name.empty-state-is-a-link-not-a-set-placeholder | rule-differs | legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | a document with no counterparty names showed only the blue "Add counterparty" link, never the greyed "Set" placeholder every other empty Document Field (Type, End date, Renewal, a custom text field) reads as |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/RepositoryCounterparties.tsx | `CounterpartyNames` always rendered the name list (empty when `names` is empty) followed by `AddName`, whose button was unconditionally the `.mx-link rp-cpn-add` "Add counterparty" link — never the `.rqv-none` "Set" look `FieldText`/`FieldPicker` use for their own empty value |
| fe:clavia/intake/common.tsx | `FieldText`'s and `FieldPicker`'s own empty state: a plain `pb-st mx-st mx-st-btn(-text)` button showing `<span className="rqv-none">{placeholder}</span>` (default placeholder `"Set"`), opening the same editor on click — the pattern every other Document Field already follows |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | with no counterparty names, the row reads as a greyed "Set" placeholder button, the same classes and look `FieldText`'s own empty state uses | legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | yes |
| t.02 | clicking that placeholder opens the same free-form box (`TextMenu`) every other counterparty box already used; Save adds the first name the same way `addName` always has | legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | yes |
| t.03 | once there is at least one name, "Add counterparty" (the link) is back for adding the next one — unchanged from before | legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | yes |
| t.04 | a Viewer (readOnly) still sees plain words with no action at all, empty or not | legal-repository-document.r.viewer-and-editor | yes |

## 4. Already true?
Answer: no — before this change, the empty state was always the link, never the placeholder.

## 5. Open points
None: this is a look-only fix to an already-decided action (`legal-repository-document.set-
counterparty.r.add-counterparty-adds-a-name`, decided `dec.2026-11-15.counterparty-is-free-text-
on-each-document`); no field, save path or one-way door is touched — only which control an empty
value renders as, confirmed directly by the PM's own words.
