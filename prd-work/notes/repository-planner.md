# repository-planner

Job: plan `part-6-vault`, now the Repository (Way 3, one whole part, from a request). Wrote two files
only: `prd-work/plan-repository.md` and this one. Nothing in `prd/` or `.claude/` was written.

## 1. Checked, not taken on trust

| claim | verdict | evidence |
|---|---|---|
| the inventory has no Repository or Vault thing, action or control | true | `prd-work/inventory-2026-11-12/inventory.json`: 32 things, 80 actions, 68 controls; the only vault hits are screen_texts from `fe:clavia/vault/*` |
| the Vault is browser-only seed data | true | `app/src/clavia/data/vaultStore.ts` is a zustand `create` over `SEED_VAULTS`, no persist, no call |
| `obj-lb-counterparty` exists and has no page | true | `backend/entities/ENTITY_TYPE/OBJ_lb_counterparty_1.json`; features.md Not written row "its own page waits for the part that owns parties"; read only by `LB \| contract.open_from_request` and `app/src/data/contracts.ts` |
| the book has no toast, keyboard or multi-file progress row for the Intake list | true | `prd/screens/part-4-requests.md` screen cases for screen.intake-list: figures, before-first-answer, loads-in-pieces, partly-loaded, piece-fails, direct-link, filter-cleared only |
| the app has one message area | true | `fe:main.tsx "<Toaster />"`; Intake and Vault both `import { toast } from 'sonner'` |
| K13 reads starts from screens, kinds, actors and `started_by`, not from `started_from` | true | `.claude/skills/write-prd/book/scripts/check.py` lines 702-730. So `actor.docusign-connect`'s actors.md row must list `legal-repository-import.add-signed-in-clavia` under "starts actions" |
| a DocuSign "everyone signed" hook exists today | true | `Legal Intake \| DocuSign Event \| everyone signed` (`6aeb754d03b6cd105ecc1f74`, v1) calls `Legal Intake \| DocuSign Event` (`6aeb73e2056184234463c9aa`, v4), which reads the envelope back. No book page describes either |
| every request quote the plan gives exists on one line | true | `grep -cF` on each, 2026-11-12, after the second answers section was added |

## 2. For the writers

- **Quote the answer lines, not the overridden lines.** Answer 4 of "Answers in chat" overrides
  §2.3's "follows the agreement it belongs to", §2.6's last bullet ("A document with no End date of
  its own shows \"Follows the main agreement\""), and §11.4 row 5's "\"Follows the main agreement\"
  when the document has no End date of its own." A writer who quotes any of those three has
  written the old rule. §11.4 row 5's first half ("Dropdown: Auto, Manual, None. Blank if not
  found.") still holds.
- **The second answers section** ("More answers in chat, 2026-11-12") settles five gaps: delete is
  for good after Undo; no e-signature and no signatures means not added, no override; nothing kept
  of a file not added; Terminated can be undone and moves Last updated to the latest timestamp; kept
  7 years after expiry "for now". Quote those lines exactly, typos included.
- **Read answer 2 carefully:** "without e-signatures or signatures we wont allow" refuses a file
  with neither. A file whose signatures are found for every party (no e-signature evidence) still
  passes, as §10.4 describes. The reviewer should check no page reads it as "e-signature evidence
  only".
- **Last updated is a timestamp** since that answer ("the latest timestamp"), while §11.4 row 8 says
  "Moves to today". The details page may still show a date; the stored value is a timestamp.
- **No `today` rule anywhere in part-6** (the brief's rule).
- **`obj-lb-counterparty` is not part-6's**, and is not read. It keeps its not-written row. The
  company-wide list is the names in use (answered, plan §2): the document stores a name as
  `counterpartyName`, text, the same shape as `legal-request.f.counterparty-name` (K62), and there
  is **no** `l.counterparty` link row. The answered question keeps its id
  `q.obj-lb-counterparty-is-the-company-wide-list`, homed on legal-repository-document/00-about.md.
- **The list's sources in the book:** `legal-repository-document.f.counterparty` and
  `legal-request.f.counterparty-name`. The answer also names playbooks and Intake documents; neither
  has a counterparty field in the book, so the list reads nothing from them (plan §13).
- **The 7-year keep rule has an erase page**, `legal-repository-document.erase-after-retention`,
  started by `timer.repository-retention`. Every rule and ripple row on it is `unknown`, naming
  q.legal-repository-document-retention-when-it-never-expires and
  q.legal-repository-document-where-files-are-stored, and both list those ids in `blocks`. The
  keep row names the delete and the erase as the two erase paths (K63/K64), never "kept for ever".
- **Delete and erase share the verb `delete`**, so their link rows' end-of-life cells (on
  `legal-repository-field.l.document` and `legal-repository-import.l.document`) must give one
  answer word both ripple rows match (K53): cascade.

## 3. Must-ask (planner §8), for the lead

1. Done: the person said yes to the thing and action lists, with four changes ("Plan check in
   chat, 2026-11-12"): a retention erase; full depth for all four features; Area renamed to
   Repository; the counterparty list left unwritten.
2. The §8 not-written list goes to the person (the §13 items are his own words; default yes).
3. Atlas needs a "Repository" Area option before the first part-6 ticket; the coordinator edits
   `product-book.json`.

## 4. Findings rows for whoever owns `prd-work/findings.md`

The four rows in plan §14: f.vault-is-replaced-by-the-repository, f.repository-menu-reverses-lb-573,
f.repository-chips-or-within-a-chip, f.intake-list-has-no-keyboard-or-toast-row.

## 5. Skill notes (not filed; the lead decides)

- planner.md has no worked example for "Way 3, one whole part, from a request, no code". This plan
  copied part-2's shape by hand. A short example in the card would save the next planner the read.
- K13's rule that only actors.md "starts actions" counts for an actor start is easy to miss: an
  action page's own `started_from: [actor.x]` does not satisfy it. Worth one line in the
  action-page-writer card.

## 6. Course correction during the run

The coordinator passed five answers mid-run. The first draft had them as open questions
(q.legal-repository-document-delete-is-for-good, -device-signature-evidence,
-false-not-signed-override, -what-a-failed-file-keeps, -file-store-and-keep,
-terminated-undo-leaves-no-trace). The plan now has them as answered blocks with decided rules and
five one-way decision pages. The file-store question split in two: how long (answered) and where
(open, `who: [engineering]`). One new question: when the 7 years start for a document that never
expires.

## 7. Second course correction: the plan check

The person's four changes, carried into the plan:
- **Retention erase:** `legal-repository-document.erase-after-retention` (verb delete, `ours:
  no-code-yet`, repository-writer), started by the new `timer.repository-retention`; home
  `feat.repository-download-and-delete.scope.retention-erase` (new scope row). Rules and ripple
  rows unknown (plan §4.4). New question q.legal-repository-document-erase-leaves-a-trace (what
  record an erase leaves, how often the timer runs; one-way, recommended one id-only history row,
  daily). Action pages 14 → 15; actors 7 → 8.
- **Depth:** full for all four; q.repository-depth answered (`"Full for all four"`),
  dec.2026-11-12.repository-depth decided by Hitansh Chandra.
- **Area:** renamed to Repository; taken off the lead's calls; Atlas needs the option first.
- **Counterparty:** no folder, no thing page; the not-written row stays; link only; the question
  moved home to legal-repository-document/00-about.md and stays open (one-way, default wait).
  Thing pages 4 → 3; inventory things this plan places 1 → 0.

## 8. Third course correction: what the counterparty list is

The person answered: "For now make the list with the Counterparty names present across documents in
Repository, playbook and Intake section documents, requests etc". Carried in:
- q.obj-lb-counterparty-is-the-company-wide-list is answered (one-way, decided by Hitansh Chandra),
  with a new decision page dec.2026-11-12.the-counterparty-list-is-the-names-in-use (pages 9 → 10).
- The dropdown rule `legal-repository-document.r.the-counterparty-list-is-the-names-in-use` is
  decided; `set-counterparty` cites it and reads `legal-request`.
- The "does the add make a new entry" half no longer applies.
- `legal-repository-document.l.counterparty` is dropped (a name points at no record), with the
  erase's counterparty ripple row.
- Three new two-way questions: names matching by case and punctuation (recommended: same, most-used
  spelling), names of deleted or erased records (recommended: drop out), and names from requests a
  Legal Junior cannot open (recommended: shown; a company name is not personal data). The third was
  not asked for; it is a privacy edge the reviewer should check, and the lead may drop it.

## 9. Fourth course correction: after wave 1 (plan §A)

Carried the "Question cards in chat" answers and the two last "Plan check" lines into plan §A,
which wins over the older sections (their tables were also updated). Id changes are listed once, in
plan §A.1. Choices I made there:
- **The stored counterparty list is a new part-6 thing, `legal-counterparty-name`** (names only, no
  links), fed by `legal-counterparty-name.add`, started by the two Repository actions and the three
  Intake/Settings actions that write a request's counterparty name. Not a field on
  `legal-intake-settings` (part-9's page). Tension: the person said "No, leave it unwritten" about
  owning the company-wide list; that was asked about the `OBJ_lb_counterparty` register record, and
  the names-only list is new. The lead should confirm in one line.
- `dec.2026-11-12.the-counterparty-list-is-the-names-in-use` is dropped rather than replaced: it was
  never written, so `replaces:` would name an undefined id. The new one is
  `dec.2026-11-12.the-counterparty-list-is-stored-names`.
- The erase-trace question's frequency half was not answered: new two-way
  `q.legal-repository-document-erase-how-often`.
- DocuSign "without the certificate" rests on the card choosing the option as written; the
  reviewer should check the rule does not say more than the card line.
- Privacy note, not a question: with one company account, every Legal user can pick any file that
  account can open.
