# Gap review, round 2

- Gap list: prd-work/gaps/gaps.json
- Sample: prd-work/gaps/review/sample-round-2.json
- Last round: prd-work/gaps/review/round-1.md
- Reviewer: a fresh agent. It confirmed and dropped no row of this scan, and did not write round 1.
- Target book: prd. As-built book: none (the `today` rules sit in prd).
- Every quote in the sample was found again by a script, in the highest saved version
  (live v3 publish and import, live v2 restore; `6ae182ccf0959a6e5a711f6f_1.json` is the only archive version).

| rows in the sample | rows checked | rows upheld | rows refuted |
|---|---|---|---|
| 24 | 24 | 22 | 2 |

Refuted: g2.06, g2.18.
Round-1 rows re-checked: 6. All 6 fixes hold (table "Round 1, re-checked").
One of them, `missing-action:obj-lb-playbook.save-chat-id`, is also in this sample (g2.13).
No severity is wrong in this sample. All 24 rows are `normal`, and `normal` fits each one.

## Round 1, re-checked

| round-1 id | gap row id | now | evidence (alias:path "quote") | still open |
|---|---|---|---|---|
| g1.02 | seed:obj-lb-playbook-obj-lb-contract | dropped | The drop reason is right. The rule is decided (prd/part-2-playbooks/obj-lb-playbook-clause/remove.md "status: decided"), but the page itself says the key "may stop the delete today" and calls it finding `f.review-clause-fk-blocks-clause-delete`. The hand delete runs with no check: fe:clavia/playbooks/usePlaybookEditor.ts "await removeClause(have.id)". The Restore part stays its own row, seed:obj-lb-playbook-restore-v2-keeps | no |
| g1.10 | missing-action:obj-lb-playbook.save-chat-id | confirmed, `code_does` fixed | It now says another device finds the chat only among the 20 newest: fe:clavia/playbooks/PlaybookAgentThread.tsx "const { cases, isLoading } = useRecentCases(20, { newChat: false })". That matches the code | no |
| g1.18 | rule-differs:screen.playbooks-list-screen.not-ok-answer | confirmed, slice fixed | Slice is now slice.obj-lb-playbook-list-paging, with feat.playbooks-list.scope.paging. The new source is real: fe:clavia/playbooks/PlaybooksListScreen.tsx "render: (p) => p.clauseCount ?? '—'," and the screen drops the count's `error`: fe:clavia/playbooks/PlaybooksListScreen.tsx "const { counts: clauseCounts } = usePlaybookClauseCounts(keys)". Note: `code_does` still names the "past 300" short count. That part has no decided target (see g1.21), so a fix should not count it as done by this row | no |
| g1.20 | access:obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | confirmed, `code_does` fixed | It now names the chat Share button (fe:clavia/chat/CaseChatHeader.tsx "<ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />"). The book's may-edit row was fixed too: prd/part-2-playbooks/obj-lb-playbook/00-about.md "even though a playbook's chat can now be shared". No page still says "No chat is shared" | no |
| g1.21 | seed:obj-lb-playbook-the-list-s | dropped | The drop reason is right: prd/part-2-playbooks/obj-lb-playbook/00-about.md "#### obj-lb-playbook.r.the-list-figures" has "status: today" and "decision: none". But its brother, seed:obj-lb-playbook-past-200-playbooks, has the same fault and was kept: see g2.18 | no (brother open) |
| g1.26 | seed:obj-lb-playbook-the-blocked-page | dropped | The drop reason is right: prd/screens/part-2-playbooks.md "| screen.artifact-blocked.back | Back to artifacts |" and the code says the same: fe:clavia/playbooks/ArtifactBlocked.tsx "Back to artifacts" | no |

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g2.01 | missing-action:obj-lb-playbook-clause.edit | upheld | fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)" goes through fe:data/playbooks.ts "useUpdateRecord<PlaybookClauseRow>(ENTITY.playbookClause" with no automation. The rule is decided (prd/part-2-playbooks/obj-lb-playbook/00-about.md "#### obj-lb-playbook.r.every-write-checks-the-editor") | no |
| g2.02 | missing-action:obj-lb-playbook-clause.rename-section | upheld | fe:clavia/playbooks/PlaybookView.tsx "change((p) => p.clauses.forEach((c) => c.section === from && (c.section = next)))" puts the new name on the draft, and the save writes it on each clause with fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)", with no editor check | no |
| g2.03 | seed:obj-lb-playbook-the-sheet-s | upheld | fe:clavia/playbooks/PlaybookView.tsx "onChange={(v) => change((p) => void (p.name = v))}" takes an empty name, and the save writes it: fe:clavia/playbooks/usePlaybookEditor.ts "name: next.name !== base.name ? next.name : current.name,". The rule is decided (prd/part-2-playbooks/obj-lb-playbook/rename.md "#### obj-lb-playbook.rename.r.a-blank-name") | no |
| g2.04 | rule-differs:obj-lb-playbook-version.lb-playbook-publish.t.finish-clauses | upheld | live:playbook.publish.v3.ts "def problems = []" and nothing adds to it, so fe:clavia/playbooks/PublishPlaybookDialog.tsx "Finish {problem.length === 1" never shows. The rule it leans on is decided: prd/part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md "#### obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused" | no |
| g2.05 | missing-action:obj-lb-playbook.lb-playbook-archive-archive | upheld | The app sends only delete and unarchive: fe:clavia/playbooks/deleteWithUndo.ts "const result = await archive({ playbookKey: key, action: 'delete' })" and fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'unarchive' })". The book's control is not built: prd/screens/part-2-playbooks.md "| screen.playbook-artifact.archive | Archive | **not built**". Note: the automation has the job, so only the control is missing; `missing-screen-control` would also fit. Not refused | no |
| g2.06 | missing-action:obj-lb-playbook.create | wrong-fact | The gap is real, but `code_does` names the wrong check. It says no automation checks "that the person may edit the playbook". On create the person is the new owner, so that check always passes. The missing check is the Legal role: prd/part-2-playbooks/obj-lb-playbook/create.md "#### obj-lb-playbook.create.r.only-the-legal-team-creates" ("status: decided"). The code has neither: fe:clavia/playbooks/NewPlaybookDialog.tsx "const createPlaybook = useCreatePlaybook()". Round 1 (g1.01) noted this and the words were not changed. A developer who reads this row adds an editor check and still lets a Non-Legal person create. Fix `code_does` to name obj-lb-playbook.create.r.only-the-legal-team-creates | yes |
| g2.07 | rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row | upheld | After the version row, the run only sets the playbook live and answers: live:playbook.publish.v3.ts "// Set the playbook live at the new version" is followed by "// Report the published version". No step writes a history row. The rule is decided | no |
| g2.08 | missing-screen-control:screen.playbook-artifact.clone | upheld | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const titleMenu: MenuEntry[] = !mine" then "? [cloneItem]": every non-owner gets Clone. A non-owner on a never-published playbook sends no version: "owner ? versions[current]?.number : (row?.published_version ?? undefined)". The rule is decided (prd/part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md "#### obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run") | no |
| g2.09 | seed:obj-lb-playbook-restore-v2-writes | upheld | live:playbook.restore_version.v2.ts has no status check among its refusals ("Only the owner of this playbook can restore one of its versions."), and "Stamp the playbook and mark it a draft" runs when `set_draft` is yes. Note: no screen calls this automation today (fe:data/playbookActions.ts "export function useRestorePlaybookVersion() {" has no caller), so it is reached only by a direct call. The gap is in the automation, so it stands | no |
| g2.10 | missing-action:obj-lb-playbook-clause.add | upheld | fe:clavia/playbooks/usePlaybookEditor.ts "const created = await createClause(want)" through fe:data/playbooks.ts "useCreateRecord<PlaybookClauseRow>(ENTITY.playbookClause", no automation, no editor check | no |
| g2.11 | seed:obj-lb-playbook-a-person-the | upheld | fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'" and no file in app/src holds "Deleted user". The rule is decided (prd/conventions/deleted-link.md "#### conv.deleted-link.r.a-gone-person-reads-deleted-user") | no |
| g2.12 | seed:obj-lb-playbook-a-second-tab | upheld | fe:clavia/playbooks/usePlaybookEditor.ts "const current = rowRef.current" then "...toPayload(current)," writes the whole row from this tab's last read. `rowRef.current = row` is set from the render, not from `reread`, and the playbook read sets no focus refetch (only fe:data/chatCase.ts "refetchOnWindowFocus: true" does). The rule is decided | no |
| g2.13 | missing-action:obj-lb-playbook.save-chat-id | upheld | fe:clavia/playbooks/PlaybookAgentThread.tsx "localStorage.setItem(CASE_KEY(playbookKey), caseId)" keeps the id in one browser, and fe:clavia/playbooks/PlaybookAgentThread.tsx "const { cases, isLoading } = useRecentCases(20, { newChat: false })" reads only the person's own 20 newest. Nothing writes a chat id on the playbook row | no |
| g2.14 | missing-action:obj-lb-playbook.change-owner | upheld | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const titleMenu: MenuEntry[] = !mine" has no Change owner item. No saved automation that touches OBJ_lb_playbook writes `ownerUserId`, and app/src only reads it (fe:data/bindings.ts "if (source.ownerUserId != null) meta.ownerUserId = String(source.ownerUserId)") | no |
| g2.15 | rule-differs:obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | upheld | fe:clavia/playbooks/PlaybookView.tsx "const deleteClause = (c: Clause) => {" deletes at once with Undo, while the section asks first: fe:clavia/playbooks/PlaybookView.tsx "onConfirm={() => deleteSection(confirmSec)}". The rule is decided | no |
| g2.16 | missing-action:obj-lb-playbook-clause.reorder | upheld | fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)" writes `section_order` and `clause_order` from the browser, no editor check | no |
| g2.17 | seed:obj-lb-playbook-a-real-delete | upheld | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Remove the playbook row". The file's steps are reads, counts, record updates and deletes, and none writes a history row. Version 1 is the only saved version. The rule is decided | no |
| g2.18 | seed:obj-lb-playbook-past-200-playbooks | wrong-fact | The target rule is `today`, not decided: prd/part-2-playbooks/obj-lb-playbook/00-about.md "#### obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time" has "status: today" and "decision: none". The code matches it (fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200"). The silent cut is a gap only in prose ("Past 200 playbooks the list says nothing and shows only the first 200."), and no decided rule says what the list, the sheet or the version menu must show past 200, 300 or 100. This is the brother of g1.21 (seed:obj-lb-playbook-the-list-s), which was dropped for the same reason. The confirmer's own note says "A PM question is owed". Drop it as book work, or get a decided rule first | yes |
| g2.19 | missing-action:obj-lb-playbook.edit-description | upheld | fe:clavia/playbooks/usePlaybookEditor.ts "await updatePlaybook(current.id, {" through fe:data/playbooks.ts "useUpdateRecord<PlaybookRow>(ENTITY.playbook)", no editor check | no |
| g2.20 | rule-differs:screen.playbook-artifact.not-ok-answer | upheld | Clone drops the reason: fe:clavia/playbooks/useClonePlaybook.ts "toast(\"Couldn't clone this artifact. Try again.\")". An answer with no `success` passes: fe:data/callable.ts "if (result.success === false) {". Restore says Restored with no read of `action_taken`: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "toast(restoredWords(row?.published_version))". Note: its faults span Clone (duplicate slice) and Restore (unarchive slice). The slice follows the quoted Restore line, which is fine | no |
| g2.21 | seed:obj-lb-playbook-the-import-s | upheld | live:playbook.import_from_eb.v3.ts "Read the clause rows as they are now" reads `OBJ_lb_playbook_clause` with "limit: 500," and no `where` on the playbook. The rule is decided (prd/part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md "status: decided") | no |
| g2.22 | seed:obj-lb-playbook-the-list-row | upheld | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'View', icon: 'look', onSelect: view }," starts a six-item menu with no Copy Link or Download. The rule is decided | no |
| g2.23 | seed:obj-lb-playbook-today-s-share | upheld | fe:clavia/playbooks/PlaybooksListScreen.tsx "onSelect: (r) => setSharingKey(r.playbook_key)," opens the Share dialog, which writes the audience on any status: fe:clavia/playbooks/playbookRowDialogs.tsx "shared_with: next.audience === 'restricted' ? next.people : []," . Sharing is on unless the app turns it off: fe:data/sharingConfig.ts "export const sharingOn = (config: SharingConfig = SHARING) => config.enableArtifactSharing !== false". The rule is decided | no |
| g2.24 | missing-action:obj-lb-playbook.set-link-name | upheld | fe:clavia/playbooks/PublishPlaybookDialog.tsx "unique_name: before.unique_name ?? name_," is written by the browser. The name is checked only by the browser after the write (fe:clavia/playbooks/PublishPlaybookDialog.tsx "const holders = await rereadHolders()"), and no automation checks the owner | no |

## Notes

- **Severity.** All 24 rows are `normal`, and I agree with each. Three I weighed:
  - g2.12 (a stale tab puts back status, version and audience). A wrong audience changes who can view a
    playbook. But a playbook holds legal wording, not personal data, so it is not `privacy`. The version
    rows stay, so nothing is lost for good, and it is not `one-way-door`.
  - g2.23 (Share writes the audience on a draft). The same reason: no personal data, so `normal`.
  - g2.09 (restore writes into an archived playbook). The current clauses are overwritten, but that is
    what any restore does, and no screen calls restore today. `normal`.
- **Brothers of g2.18.** The same `today`-rule fault may sit in the not-ok-answer row
  rule-differs:screen.playbooks-list-screen.not-ok-answer ("past 300 clause rows the counts are short").
  Its other parts stand, so I did not refuse it. A fix should not count the "past 300" part as covered.
- **Brother of g2.06.** Every `missing-action:` row with kind `access` says "may edit the playbook". That is
  right for edits. It is wrong only where the person cannot yet be an editor, which is create. I checked
  the other access rows in this sample (g2.01, g2.02, g2.10, g2.16, g2.19, g2.24): they are edits, so they are right.
- **Ids and kinds.** Round 1's note still holds: 7 rows in this sample have an id that starts with
  `missing-action:` and kind `access`, and g2.08 has id `missing-screen-control:` and kind `rule-differs`.
  This is for the skill owner to decide, not a refusal.
- **Confirm agents' notes**, read after my pass: prd-work/gaps/notes/gap-confirmer-playbooks-seeded.md says
  "Both rows are kept, because a short count shown as true is clearly wrong", for the-list-figures and
  the-list-reads-200. Round 1 dropped the first. The second is g2.18.
