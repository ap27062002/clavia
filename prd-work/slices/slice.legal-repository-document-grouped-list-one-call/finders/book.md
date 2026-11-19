---
finder: book
slice: slice.legal-repository-document-grouped-list-one-call
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | `legal-repository-document.r.the-list-loads-as-the-intake-list-does` carries the Repository's whole per-group loading/error/refresh text, but its own baseline — "the way the Intake list does" — has no grouping at all: Intake's feature row never offers Group by anything. A future edit to the Intake load rule this rule leans on (`legal-request.r.the-intake-list-loads-in-three-reads`) has nothing on the Intake side to show it must also revisit the Repository's group-seed text, because that text describes a mechanism Intake does not and cannot have. | this change adds the grouped-read fallback/error/refresh text to exactly this shared rule, deepening a rule that already mixes a borrowed baseline with Repository-only mechanics the baseline cannot be checked against | legal-repository-document.r.the-list-loads-as-the-intake-list-does |
| book.2 | Four screen cases (`before-first-answer`, `loads-in-pieces`, `partly-loaded`, `piece-fails`) all point at this one rule, but only the thing-rule's own paragraph (not any screen case row) spells out the new third failure state — one group's own "This group could not be loaded." — in words; the Intake screen's matching case (`screen.intake-list.k.piece-fails`) spells its two failure states out directly in the screen table itself. A reader of the Repository's screen cases table alone would not learn that a grouped read now has three distinct failure states, only two of which (first batch, later batch) are inherited from Intake's pattern. | this slice changed the thing-rule's prose, not the screen's own case row, so the screen table (what `check.py` and a quick skim of `screens/part-6-vault.md` shows) still reads as if Repository failure states mirror Intake's one-for-one | screen.repository-list.k.piece-fails |
| book.3 | `legal-repository-document.r.one-level-of-grouping` says "Groups with no matching document" are hidden, so the book guarantees `groups` (and, by construction, `groupRows`) never contains an empty group — the "a group with 0 rows" case the hard-part prompt list raises is already ruled out by a different, unchanged rule this change does not touch, so a reviewer checking only the changed rows could wrongly treat "a seeded group with zero rows" as an open case to still decide, when the book already closed it elsewhere. | this rule is read (not changed) by this slice (today.md section 2: "reads ... only how the first groups' rows arrive changed"), so its "hide empty groups" guarantee is easy to miss when judging whether the new per-group seed/fallback text needs an empty-group branch | legal-repository-document.r.one-level-of-grouping |

0 further rows: read `prd/screens/part-6-vault.md` (every `repository-list.k.*` row),
`prd/part-6-vault/legal-repository-document/00-about.md` (both touched rules in full, plus the
grouping rule above and `legal-repository-document.r.the-details-page-opens-in-place` /
`r.the-keyboard-way` the same screen cases also cite), `prd/part-6-vault/feature-repository-list.md`'s
`feat.repository-list.scope.group` row, and `prd/generated/points-at-me.md`'s
`## legal-repository-document` section (every row there is about delete, retention or merge
ripple, none about a List read or grouping, so "Points at me" has no hard part for this change).
