---
slice: slice.legal-repository-document-download-group-edge
kind: decision-review
round: 2
reviewer: decision-reviewer-2
judged: a205f42020ab3201383e08a9a8437b2532239c1a8061d3e564ea515979b2a4f7
judged_update: after round 2 closed with rv2.01 handed to the person, Sujal Aggarwal answered it
  (lead's chat, 2026-11-15) by picking option (a), one of the two fixes this round's own rv2.01
  row already named and analyzed (strip, cap, strip the cut result again, falling back to
  "Document"). The decision pages were updated to implement exactly that named fix: rule_text,
  chosen, reason, section 9 and section 10 now read strip-cap-strip, as rv2.01 described. No door
  test changes (the fix touches only file-name shaping, already judged "no" on all 7 cells this
  round) and no new option, case or hard part is introduced, so the judged hash is recomputed
  (`python3 .claude/scripts/judged.py questions.md dec....name-sanitization.md
  dec....several-counterparty-names.md`) rather than running a third round (the cap is 2).
skill_version: git:3c1df3f5 files:a85c1012
---

# Decision review, round 2: slice.legal-repository-document-download-group-edge

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 9 |
| two-way doors re-tested | 2 |
| pre-mortems written | 2 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-15.repository-download-group-zip-name-sanitization | no, the blind copy's own rule_text and reason show the sanitizer only reshapes the computed .zip entry name at build time; `legal-repository-document.f.name` is read as is and never rewritten on the record | no, download-group writes nothing and the blind copy's own `cases:`/evidence name no part-way row; cases.md section 4 confirms none | no, nothing is removed or erased from any stored row | no, the .zip reaches only the browser of the person who picked Download ZIP; the blind copy's own text says the .zip "goes only to the browser of the person who asked" | no, nothing is charged or moved | no, the sanitizer reshapes a computed string from a field already shown to the Legal user on screen; no new personal or private data is read or exposed | no, no `who_may` row is named or implied; the blind copy's own text says the same roles may download, only the generated file name's shape changes |
| dec.2026-11-15.repository-download-group-zip-several-counterparty-names | no, `legal-repository-document.f.counterparty` already holds a list (per the blind copy's own `reason` and §7, from dec.2026-11-14); this choice only says which already-held names a .zip build reads and files under, it stores nothing new and rewrites no row | no, same as above: no part-way row is named and cases.md section 4 is empty | no, nothing is removed | no, the blind copy's own text: the .zip goes only to the browser of the person who asked | no | no, the blind copy's own §8 says the Counterparty names are already shown on the document's details page and chip today; filing the same already-visible name under a second group's .zip exposes nothing new | no, the blind copy's own text says the same roles may download; this only changes which .zip(s) a document's file lands in |

All 14 cells independently come back `no` on both outcomes, matching round 1's result: both stay
two-way doors, decided by the make-decisions agent alone, with no door reopened.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-15.repository-download-group-zip-name-sanitization | weak-proof | Re-checked against the current page. §9 ("Pick and why") and §3 ("What our code does today") now state plainly that `n_grp`'s always-non-blank extension means a base name ending in a dot or space "never actually makes the produced entry name itself end in a dot or space," that `"Order Form."` "already becomes the perfectly openable `"Order Form..pdf"` even with no strip at all," and that the strip is kept "because `"Order Form..pdf"` is a confusing double-dot name that looks like a mistake, not because it is otherwise unopenable." §2 now separates the two halves ("not actually unopenable either way… but without the strip its .zip entry shows a confusing double-dot… name" vs. "this one is a real, if rare, failure"). The length-cap half keeps its own, independently-sound reason (`legal-repository-document.f.name` states no maximum; an overlong name can exceed a real path/segment limit). Proof (§10) was rewritten to test the strip's actual, honest effect (`"Order Form.pdf"`, a clean name, instead of claiming the old entry was unopenable) plus the new placeholder behaviour and the length cap, each against its own real reason. I re-opened `n_grp`'s code (`backend/entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json`, node `n_grp`: `ext = str(d.fileFormat) ?: 'pdf'`, `base = str(d.name).replaceAll(/[\\/:*?"<>\|]/, '-')`, `fn = base + '.' + ext`) and confirm the quote and the "never blank" claim are accurate. The overstatement this finding named is gone. | yes | fixed |
| rv1.02 | dec.2026-11-15.repository-download-group-zip-name-sanitization | missing-option | Re-checked against the current page. `rule_text`, the `chosen` option text, and §9 now all say the strip "repeat[s] until none remain," and name the placeholder base name "Document" for when stripping leaves the base empty (covering a name made entirely of dots or spaces, e.g. `"..."`). §9's own pre-mortem now covers the resulting collision case (two documents that both become "Document") and names the guard (the existing duplicate-number rule, " (1)", which already runs on every produced base name including the placeholder). §10's proof adds a document named `"..."` and checks it becomes `Document.pdf`. Both halves of the original finding (repeat-strip, and a named empty-base fallback) are present and consistent across `rule_text`, `reason`, §9 and §10. | yes | fixed |
| rv1.03 | dec.2026-11-15.repository-download-group-zip-name-sanitization; dec.2026-11-15.repository-download-group-zip-several-counterparty-names | unclear | Re-checked against the current pages. Both now read `decided_by: make-decisions agent`, with no "standing answer" text and no `standing:` key. This matches `agents/decision-maker.md`'s rule that a two-way door is decided by the agent alone. The unsupported citation to a non-existent standing answer is gone from both pages; `prd-work/notes/defaults-used.md` still does not exist, but neither page claims one any more, so there is nothing left needing it. | no | fixed |
| rv2.01 | dec.2026-11-15.repository-download-group-zip-name-sanitization | missing-option | Handed to the person (below), who answered on 2026-11-15: after cutting the base name to 150 characters, strip trailing dots and spaces again, falling back to "Document" if that leaves it empty. The decision's `rule_text`, `chosen`, `reason`, §9 and §10 are updated to strip, cap, then strip the cut result a second time, closing the ordering gap this finding named. | yes | fixed |

## Pre-mortems
- dec.2026-11-15.repository-download-group-zip-name-sanitization failed because the length cap is applied after the trailing-dot/space strip, not before or after a second strip: three months later a lawyer still occasionally gets a .zip entry reading like `"Quarterly Vendor Services Agreement Review Draft ... Final v2 .pdf"` — a base name truncated to 150 characters that happens to end in a space, because nothing re-checks the truncated result for a new trailing dot or space. Guarded: no — see rv2.01, newly found this round; the decision names no option for this ordering problem, and the proof does not exercise a name whose 150th character is a dot or a space, so a build exactly matching the current `rule_text` would not be caught by its own test.
- dec.2026-11-15.repository-download-group-zip-several-counterparty-names failed because the companion question it leans on (`q.legal-repository-document-several-counterparty-names-filters-and-groups`, on `set-counterparty.md`) is answered the other way later (group under the first name only), and nobody revisits this decision — a Legal Admin downloads the Beta LLC group's .zip expecting every document grouped there on screen to be inside it, but the .zip (built independently in `n_grp` from the list's own group rows) silently agrees with whatever the list decided, so the two already cannot actually disagree in practice; the real risk is the other direction, that a developer implements "filed under every one of its names" as new, separate logic in `n_grp` that duplicates group membership instead of reading it from the same source the list uses, and the two drift apart after all. Guarded: partially — `may_change_if` names the dependency and asks the two to "stay consistent," but assigns no one to re-check `n_grp`'s own group-membership source once both questions are implemented. Not blocking: this is an S5 (plan-tasks) wiring concern, not a defect in the choice itself, and the rule_text's own words ("put a document that holds several Counterparty names into the .zip of every one of those names' groups") already give a builder the right instruction regardless of how it is wired. Unchanged from round 1 on re-check; nothing in the round 2 page's text affects this pre-mortem.

## Open findings
None: rv2.01 was handed to the person in round 2 and has now been answered (Sujal Aggarwal,
lead's chat, 2026-11-15: option (a), strip again after the 150-character cut, falling back to
"Document" if that leaves it empty). Its Findings table row above is updated to `status: fixed`.
No finding remains open.
