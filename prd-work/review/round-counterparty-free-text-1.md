# Review: chg.2026-11-15.repository-counterparty-free-text, round 1

reviewer: repository-counterparty-reviewer (fresh; wrote no page)
scope: one change note, its decision, the PM request and four cards, and every page `git diff main` lists.

- action pages checked: 6 (set-counterparty, add, delete, erase-after-retention, legal-repository-import.check, legal-counterparty-name.add)
- started_from sources opened: n/a (no inventory; ours: no-code-yet)
- automations checked for version: 0 (none cited)
- today rows sampled: 0 of 0
- cases tried: 9
- pm: quotes opened: 15 of 15 (every quote of the request file in the diff)
- eye-read controls checked: 0 (none)
- "silent" claims searched again: 0 (none in scope)
- check.py prd: only K83, K92, K87 block, as on main.

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| cf1.01 | part-6-vault/legal-repository-document/set-counterparty.md | wrong-fact | PM chose pm:request-2026-11-15-repository-counterparty-free-text.md "Same as custom text fields today."; custom text says legal-repository-field/edit.md "show \"<Field> updated.\""; the page's rules and t-rows say "Counterparty set to <value> by <person>." and invent "Counterparty <value> added by <person>." / "Counterparty <value> removed by <person>." with no quote and no `ours: yes` | yes |
| cf1.02 | part-6-vault/legal-repository-document/set-counterparty.md | wrong-fact | r.the-cross-removes-that-name "take that name off the document at once" (no confirm, no Undo) and "show a message saying it was removed": the quotes say only "a remove ×"; not marked ours | yes |
| cf1.03 | part-6-vault/legal-repository-document/set-counterparty.md | wrong-fact | prose under r.add-counterparty-adds-a-name "A name typed twice on one document is stored twice" is a decided behaviour in no quote and no rule; "after the document's other names" and "keep ... their order" also unquoted, not ours | yes |
| cf1.04 | part-6-vault/legal-repository-document/00-about.md | wrong-fact | r.several-counterparty-names-on-the-list "with every name in full on hover": not in the card quote; cited r.cut-text-shows-in-full-on-hover covers only "text that does not fit", not "+N" | yes |
| cf1.05 | part-6-vault/legal-repository-document/00-about.md | missing | duplicate names on one document: chip count (1 or 2 under "Acme Corp"?), group shows the row once or twice, cell "Acme Corp +1"? r.several-counterparty-names-on-the-list does not say | no |
| cf1.06 | part-6-vault/legal-repository-document/00-about.md | missing | filter + group: "Tri-Party MSA" (Acme Corp, Beta LLC), chip ticks Beta LLC, grouped by Counterparty: does the Acme Corp group show? r.one-level-of-grouping "hide groups with no matching document" and r.a-group-header-says-its-name-and-count do not say; same for a search "beta" | no |
| cf1.07 | part-6-vault/legal-repository-document/00-about.md | missing | no names left: example x.the-last-name-is-removed says "Counterparty shows only the \"Add counterparty\" link", but no rule says it, and r.nine-document-fields-in-order subtitle "<Counterparty> · <Status>" with no name is unanswered | no |
| cf1.08 | part-6-vault/legal-repository-document/00-about.md | missing | keyboard: r.the-keys-the-request-does-not-give covers "the Document Field dropdowns", not the name buttons, × or "Add counterparty"; where focus goes after × removes the focused line is unanswered (screen.repository-details.k.keyboard) | no |
| cf1.09 | proofs.md | not-carried | rows proof.repository-details-counterparty-picked-already-stored through proof.repository-details-counterparty-fast-typed-name (12 rows) prove removed rules, e.g. "the stored counterparty list holds 300 names"; states row screen.repository-details normal still lists them; no row proves the 6 new rules | yes |
| cf1.10 | journeys.md | not-carried | journey.ana-fills-and-corrects-the-repository step 24 "counterparty Orbit Ltd (the stored name it matches)" | yes |
| cf1.11 | part-0-front/features.md | not-carried | Not written, Whole parts: "its own list of counterparty names is a record of its own, legal-counterparty-name." | yes |
| cf1.12 | part-6-vault/legal-repository-document/set-counterparty.md | missing | no length limit on a name, no cap on how many names; no too-many or input-while-busy row (legal-repository-field.edit has input-while-busy) | no |
| cf1.13 | part-6-vault/legal-repository-document/00-about.md | unclear | r.read-counterparty-names-are-kept-as-read "in the order read" unquoted; only the trimming is marked ours | no |

Consistent, no finding: chips-or-within-and-and-across, a-chip-offers-only-values-in-use (counts per name), search, all-n-clears-filters-only (example counts 2), and the .zip decision dec.2026-11-15.repository-download-group-zip-several-counterparty-names. No Intake page still starts legal-counterparty-name.add. Glossary, screens, feature page and the old change note are carried.
