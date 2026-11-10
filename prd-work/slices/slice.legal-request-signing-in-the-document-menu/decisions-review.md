---
slice: slice.legal-request-signing-in-the-document-menu
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
---

# Decision review, round 1: slice.legal-request-signing-in-the-document-menu

| measure | count |
|---|---|
| outcomes checked | 9 |
| reference quotes opened | 27 (every `pm:` and `fe:` quote in the decision, the question, the 00-about note, the legal-comment tab list, the 8 screen rows and the slice files, checked by script; plus her Atlas reply itself) |
| two-way doors re-tested | 1 (7 door_tests) |
| pre-mortems written | 2 |

## Findings
| id | outcome | finding | severity (blocking/minor/none) | fix |
|---|---|---|---|---|
| dr.1 | quotes word for word | Every `pm:answers.md "..."` quote ("Each document's ⋯ menu, next to Remind signers:", "a warning on the row for a bounced email", "(expired only)", "(signed only)", "that lists each signer on hover") is a substring of the last answers.md row; `pm:request-2026-11-10-lb-540-remove-signatures-tab.md "Remove signatures tab from the tab groups"` is the request file's only line. Every `fe:` quote in the screen rows, the decision, the 00-about note and legal-comment/00-about.md is found in the worktree's app/src. The one miss, today.md's `fe:clavia/intake/RequestPage.tsx "['sign', 'Signatures'],"`, quotes origin/main, which is what today.md describes; it is right there. | none | none |
| dr.2 | chosen option, door, decided_by | Her Atlas reply (e_6af2d79ffca19c09b4bdf67f, to e_6af2ceaefca19c09b4bd64a9, LB-540) is option 1 of that comment, word for word, ending "(Recommended.)". `chosen` is option 1; `decided_by: person: Apoorva Ankit, 2026-11-10` matches. Two-way is right. Re-tested against the code: nothing stored changes (only drawing and `readRequestUrl` aliases); no new message (the same `useEnvelopeAction` ops void / change_signer and the same `sendForSignature` for Send again); nothing erased; same people see signer names (DocRow is drawn for whoever could open the tab before); permissions: `mayManageSigning = canWorkRequest(signedIn, r.assignee_user_id)` is exactly the old tab's `mayWork`. All seven door_tests hold. | none | none |
| dr.3 | presented as her words | answers.md says "Her words: Each document's ⋯ menu, ..." but those words are Harshal Baban Kotti's option 1 text, which she pasted back as her reply. It is a faithful choice, not a misquote, but the row should say so, and it cites only the question's comment id, not her reply's id. | minor | answers.md: "Her reply repeats option 1 word for word (comment e_6af2d79ffca19c09b4bdf67f):" |
| dr.4 | menu items per envelope state | `docSigningMenu` speaks for the newest envelope carrying the document: out/partial gives Change signer… (signers not signed, declined or skipped) and Void signature request; expired gives Send again only; signed gives Download certificate (off with the tip when no certificate was kept); declined/voided give nothing. Order in RequestPage: Remind signers, Change signer…, Send again, Download certificate, Void signature request (red), then Compare, as the rows say. Tests cover every state. | none | none |
| dr.5 | who-may identical to the tab | Change signer… uses `canChangeSigner(e, s, may)` (the tab's row ⋯); Send again and Void use `envelopeActions(e, may)` (the tab's buttons); Download certificate ignores `may`, as the tab did. The bounce line's Change signer now also needs `canChangeSigner` (the tab needed only `may`): stricter by one case that cannot occur on a bounce line (a declined/skipped signer on a live envelope). Remind still uses `remindableEnvelopeFor` with the same `may`. | none | none |
| dr.6 | ?tab=sign, chip states, warnings | `TAB_ALIASES = { sign: 'docs' }` passed to both `readRequestUrl` calls; tested, `Object.hasOwn` guards `toString`. Chip: Out for signature / Out for signature, n of m signed / Signed / Expired, none when voided or declined; hover lists "<name>, for <side>: <status>". Warnings: bounce (with Change signer), edited inside DocuSign, decline line, expiry line. The decline/edited/expiry lines go beyond her words; the decision and the screen row say plainly they are the tab's own lines kept, not hers. Two tips that named the tab are reworded. | none | none |
| dr.7 | brother miss: the backend still names the tab | hp.tips-name-the-tab caught the two app tips but not the deployed `Legal Intake \| Signing` (backend/entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json), which writes an Activity line ending "Send it again from the Signatures tab." when it voids an envelope edited inside DocuSign; backend/docs/automations/legal-intake-signing.md also says "void it on the Signatures tab" and "The app calls it from the Signatures tab". People will read an Activity line pointing at a tab that is gone. | minor | add a backend task or gap (reword to "from the document's ⋯ menu") and fix the doc; note it in hard-parts as the missed brother |
| dr.8 | what the tab offered that is now lost | Kept: every action, signer status, the warnings, Mark completed (Overview banner), the signed copy (the row). Lost or thinner: (a) signer emails, shown on every tab row, now only in a bounce line and the Change signer dialog; (b) which version was sent (the card's "title v<n>"); (c) the cards of older envelopes on the same document, with their void/decline reasons, now only in Activity (cases.md says so); (d) which other documents share the envelope: the Void dialog opened from one row does not name the other documents it unlocks. None contradicts her answer, which names hover status only. | minor | either add the email to the hover line and the documents to the Void dialog's lead, or write (a)-(d) into the decision's "Why" as accepted losses |
| dr.9 | proof | tasks.md lists 0 proofs; vitest covers the pure rules and the PR's browser steps are the check. The project rule is a proof per rule; the 6 new screen rows have none written. | minor | write-proofs for the doc-menu and doc-signing rows (out, signed, expired, bounced, declined, not allowed, ?tab=sign) before the slice is called done |

## Pre-mortems
- **One row voids another row's document.** An envelope carrying two documents shows the same chip and the same Void signature request on both rows. A lawyer voids from the NDA row meaning "this one", and the MSA, sent in the same envelope, is unlocked and its signers told too. The old card listed every document in its header, so the scope was visible; the new Void dialog names only the signers. Guard: dr.8(d), name the envelope's documents in the Void (and Change signer) dialog.
- **The prototype pulls the tab back.** The prototype still has a Signatures tab (hidden behind a flag). A later design or figma-match pass on the request page sees a "missing" tab and restores it, undoing her answer. Guard: screen.request-page.tab-signatures says gone on purpose with the decision id; any screen-matching work must read that row first.

## Verdict
pass: the decision is her reply on LB-540 (option 1, word for word), a person decided it, the door is two-way and holds against the code, every quote is exact, and the code puts each action in the document's ⋯ menu per envelope state with the old tab's who-may; the minor findings (her-words wording, the backend Activity line still naming the tab, the thinner details, no proofs) do not block.

## After the review (the author, not the reviewer)
- dr.3: fixed. answers.md now says her reply pastes option 1's text back word for word, and cites her reply e_6af2d79ffca19c09b4bdf67f as well as the question comment; the decision, the question block and questions.md cite both.
- dr.8 (a): fixed. The chip's hover lists each signer's email: <name> (<email>), for <side>: <status>.
- Pre-mortem "one row voids another row's document": fixed. Void signature request names every document the envelope carries when there are two or more (`VoidDialog` `covers`), and screen.request-page.doc-menu-void-signature says so.
- dr.7: open, out of this frontend slice. The deployed `Legal Intake | Signing` sync's Activity lines and backend/docs/automations/legal-intake-signing.md still name the Signatures tab; a backend follow-up, listed in the PR.
- dr.8 (b, c): kept as the decision says: the row speaks for the newest envelope; the sent version is in the Send line in Activity, and older envelopes' reasons are in Activity.
- dr.9: open. No proofs.md rows for the new screen rows; the vitest cases and the PR's browser steps are the check until write-proofs runs.
