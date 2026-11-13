# LB-561 build D: backend (approval, edited line, signing, export, clean copy, compare)

Builder D, 2026-11-11. Tenant orbit.uat.unifyapps.com, through UnifyApps Headless only. Every automation was read live
with `open_workflow`, changed, and saved as a new draft with `compile_and_save_workflow` (expectedVersion). **Nothing was
deployed.** No record was deleted. Test runs are `workflow_test` runs on RQ-2027 (`e_6aef571b50d33919878c6f0b`) only.

## Saved drafts (not deployed)

| automation | id | read (live) | saved | deployed now | tasks |
|---|---|---|---|---|---|
| Legal Document \| Approval | 6addd575fabd1f57db8843f2 | v0 | **v1** | v0 | task:approval-clears-an-edited-versions-approval |
| Legal Document \| Record Edit | 6aea050cad938653b0dc1951 | v1 | **v3** (v2 was a step on the way) | v1 | task:record-edit-writes-one-line-per-version, task:record-edit-clears-the-saved-versions-approval |
| Legal Document \| Export | 6add049f4c0e205463f2d4f5 | v5 | **v6** | v5 | task:export-reads-each-version-as-it-stands |
| Legal Email \| Clean Copy | 6ae729e13687116aed75546c | v5 | **v6** | v3 | task:clean-copy-reads-each-version-as-it-stands |
| Legal Document \| Compare | 6add049d4c0e205463f2d4de | v12 | **v13** | v11 | task:compare-reads-each-side-as-it-stands |
| Legal Intake \| Signing | 6addd56ffabd1f57db884308 | v18 | **v19: DO NOT DEPLOY, reference only** | v13 | task:signing-refuses-while-any-version-is-in-word, task:signing-sends-any-version-not-a-comparison: wait on LB-595 (see Decided below) |
| Legal Intake \| DocuSign actions | 6af2bb475a29e6a9be4f9408 | v1 | **not saved**: LB-521's owner fixes the compile error first (see Decided below) | v1 | task:docusign-checks-sessions-before-the-envelope, task:docusign-sends-the-version-picked-and-refuses-a-comparison |
| Legal Intake \| DocuSign | 6ae5ad4f6db84f2d75f8c4c9 | v18 | not changed (the tasks say it only picks the connection) | v18 | none |

Undeployed work of others sits under some of these drafts, so a deploy of my draft deploys it too: Compare v12, Clean
Copy v4 and v5. Signing v14 to v18 (v18 is LB-595) sits under Signing v19, which is why v19 is not to be deployed.

## Stored shape these drafts read and write

- **A version's own editable doc**: `versions[i].artifactId`. Legal Document \| SharePoint's live draft (builder E, v31)
  already reads the same key (`lbDoc`: "its own (versions[n].artifactId), else the row's for the newest"). Builder C
  (Add) must write the handle under this key, or every reader here falls back to today's rule.
- **The versions stored before** share one doc: the one the last of them keeps as its own handle (task
  add-keeps-the-last-stored-version-live-doc), else the row's `artifactId`. An older stored-before version is read from
  that doc's snapshot (`/snapshot?entityVersion=<docVersion>`), not from the row's doc, which by then is the newest
  version's own doc.
- **Word sessions**: as SharePoint v31 keeps them, the first at the top of `editorFile` (its `version` names the
  version), every other under `editorFile.sessions.v<n>`.
- **The "ask to restart" mark** (Sujal, 2026-11-11: per person, per version, on the version entry):
  `versions[i].askRestart`, a list of user ids. Written by Approval's `clear` op on a page save into a version whose
  approval waits; dropped by the `asked` op (the page calls it once it asked the person) and dropped whenever that
  approval stops waiting or is asked again (approve that completes it, changes, cancel, withdraw, replace, ask).

## What each draft does

**Approval v1.** Two new ops. `clear` (version required; `from: page | word`, default page): an approved version
(`ap.state` or the older `approval.state` = approved) loses its approval under both keys, one Activity line
"edited v<n> of <title>, which cleared its approval" (ev status, ref {docId, v}), no message; a waiting approval stays,
and on a page save the caller's id is added to `askRestart` (once); a Word save asks nobody; nothing else is written
(no write, no line when nothing changed). Answer gains `cleared` and `askRestart`. `asked` (version required) drops the
caller's mark. The list is read in the same run just before the write; only that version's entry changes. A run with
no Activity lines no longer calls the bulk create (the `asked` op has none).

**Record Edit v3.** New input `version` (the version the save wrote into; none = the current version, as before; one
outside 1..n is refused "There is no version <n> of <title>."). The line stays "edited <title> in place", now with
`ref.v` = that version. The burst lookup is filtered on the server by request, ev, cutoff, `ref.docId`, `ref.v` and
`who.userId`, so it is one line per person per version per 10 minutes and the 100-row page holds only that burst.
`lastEdited` is set on a save into any version. After the line it calls Approval `clear` (from page, that version),
onError CONTINUE.

**Export v6, Clean Copy v6, Compare v13, Signing v19 (signed copy).** Every newest-or-snapshot reader (Export 1, Clean
Copy 2 plus its own file-or-doc choice, Compare 3, Signing 1) reads a version with its own doc from that doc as it
stands now; a stored-before version keeps today's rule on the shared doc above. Clean Copy sends a version with its own
doc from that doc even when it came in as a Word file (its words may have been edited since). Clean Copy's Python step
had `startswith('{{')`, which today's compiler refuses as a pill; it is now `'{' + '{'`, same behaviour.

**Signing v19.** Before a send it syncs every Word session of each document sent (each version's, passing
`version` to SharePoint sync), refuses a failed sync naming the version ("Could not check v<n> of <title> ..."), and
refuses while a session is open on any version of a document sent, naming the person and the version ("Ana has v1 of
<title> open in Word. ..."). The version picked is sent (v18 already allowed any version). The one `locked` flag still
locks the whole document while out or signed.

## Test runs (workflow_test, RQ-2027)

Test rows made for these runs, on RQ-2027, titled "(Claude, delete me)" and left in place (no deletes):
- `e_6af4837ca9e4d66ca4c7ee2c` "LB-561 D approval test": v1 approved, v2 waiting, v3 approved under the older
  `approval` key, v4 approved; each with its own `artifactId` pointing at an existing test doc (read only).
- `e_6af48446a6554636e766a710` "LB-561 D mixed versions test": v1 stored before (no handle), v2 the last stored before
  (handle = the old shared doc e_6af2f300…389), v3 added since (own doc e_6af417d1…353, plus a Word file).
- `e_6af4847bb3157039e422f39f`, the comparison document Compare made in run cmp-v1-v3.

| rule / task | run | id | result |
|---|---|---|---|
| clear needs a version | ap-noversion | 6af4838a6f52fd4ca4f9bf6c | refused "clear: which version? give version" |
| an edit clears v1's approval, one line | ap-clear-v1 | 6af4838ddd35571f71928a7d | v1 `ap` gone, v2/v3/v4 untouched, 1 line naming v1 |
| a second save adds no second line | ap-clear-v1-again | 6af483b7e94b312364f33e98 | cleared false, no write, no line |
| a Word edit leaves a waiting approval, asks nobody | ap-clear-v2-word | 6af483bb29300a4a57610db1 | no write, askRestart false |
| a page edit on a waiting approval marks the editor | ap-clear-v2-page | 6af483be6f52fd4ca4f9d24f | v2 stays pending, `askRestart` = [editor] |
| the mark is kept once | ap-clear-v2-page-again | 6af483c1ff14313609035c36 | no write |
| older `approval` key cleared too (Word edit) | ap-clear-v3-word | 6af483c46f52fd4ca4f9d2bb | v3 `approval` gone, 1 line naming v3 |
| asked needs a version | ap-asked-nov | 6af483dda84f3112defa9a20 | refused |
| asked drops the mark | ap-asked-v2 | 6af483e0e94b312364f34967 | `askRestart` gone, v2 still pending |
| a restart (withdraw) drops the mark | ap-clear-v2-remark, ap-withdraw-v2 | 6af483e4ff14313609053869, 6af483e6ff14313609055759 | marked, then withdrawn with no mark left |
| edited line names v1 | re-v1 | 6af4840fe94b312364f35382 | line ref.v 1, lastEdited set |
| v3 in the same burst gets its own line | re-v3 | 6af48412dd35571f71929e40 | line ref.v 3 |
| v1 again within 10 min: no line | re-v1-again | 6af48414dd35571f71929e53 | activity false (server filter works) |
| no version given: the current one | re-noversion | 6af4841529300a4a576112d3 | line ref.v 4 |
| a version that does not exist | re-v9 | 6af484185add295706d33f19 | refused, nothing written |
| a deleted document | re-gone | 6af4841add35571f71929e6c | refused "This document was deleted." |
| Export: own doc read live | ex-v1-docx, ex-v3-pdf | 6af48431dd35571f7192a01f, 6af484345add295706d34164 | GET /api/doc/<own aid> |
| Export: stored-before doc unchanged | ex-legacy-v1, ex-legacy-v4 | 6af4843664c31201994c500b, 6af4843964c31201994c502b | v1 snapshot, v4 live, as before |
| Export: mixed | ex-mix-v1/v2/v3 | 6af4844fdd35571f7192a4f0, 6af484536f52fd4ca4f9dda5, 6af4845a64c31201994c520b | v1 snapshot of the shared doc, v2 shared doc live, v3 own doc live |
| Clean Copy: mixed and own | cc-mix-v1/v2/v3, cc-own-v1 | 6af48451a84f3112defaa709, 6af484576f52fd4ca4f9ddca, 6af4845ca84f3112defaa768, 6af4845e6f52fd4ca4f9de3b | same paths as Export |
| Clean Copy: own doc wins over the Word file | cc-mix-v3-wordfile | 6af48470a84f3112defaa7e5 | GET own doc, not the file |
| Clean Copy: no such version | cc-v7 | 6af4846164c31201994c5278 | refused |
| Compare: each side as it stands | cmp-v1-v3 | 6af48479e94b312364f35db0 | v1 snapshot of the shared doc, v3 own doc live |
| Signing: a session on v1 refuses sending v3 | sg-busy-v1-send-v3 | 6af484dd29300a4a57611c4a | refused "Ana (test) has v1 of … open in Word"; the sync was called with version 1 |
| Signing: an older version (v1) may be sent | sg-send-v1 | 6af484ea5add295706d34b51 | Clavia provider (records only, no DocuSign, no mail; signer address `.invalid`); doc locked, signing out |
| Signing: while out, every version is locked | sg-send-v3-locked | 6af484f7a84f3112defab71a | refused "… is out for signature already" |
| (clean-up) the test envelope voided | sg-void | 6af484fb5add295706d34cf6 | unlocked; request back to negotiation |

Not proven by a run:
- **Record Edit to Approval end to end.** A called automation runs its deployed version, and the deployed Approval
  (v0) has no `clear` op: in re-v1 the call answered "v1 … has no approval asked", ok false, nothing written. Once
  Approval v1 is deployed, run Record Edit on an approved version and read the version's approval.
- **The busy-session refusal on a real Word file.** The run used a session row with a made-up file id; SharePoint
  answered "not in SharePoint" and the refusal came from the session row. A failed sync naming the version was not
  reached.
- **A DocuSign send** of any kind (by the brief: no real send).
- **The signed copy** (Signing's copies step) reading a version's own doc: same code as Export, not run.
- Best practice score: not read; `get_workflow_best_practice_report` answered HTTP 500.

## Decided by Sujal Aggarwal (2026-11-11, through the coordinator)

1. **Signing: LB-595 goes first.** Harshal Baban Kotti's LB-595 (Signing v18, saved, not deployed) is deployed first.
   It sends any version, comparisons included, following Apoorva Ankit's later answer on LB-595. So the 8B line "a
   comparison is refused" is not built. **My Signing v19 must NOT be deployed:** it sits on Harshal's undeployed v18.
   It stays as a reference only. Once his Signing is deployed, LB-561 re-applies these two checks on top of his
   version (open it live again, then save a new draft):
   - **Every version locked while any is out or signed.** A send is refused while the document is out for signature
     or signed, whichever version is sent (the one `locked` flag). Also: the signed copy reads a version with its own
     doc (`versions[i].artifactId`) from that doc as it stands now, and a stored-before version from the shared doc's
     snapshot (the same `pickVersion` change as Export v6). Runs 6af484ea5add295706d34b51 and
     6af484f7a84f3112defab71a show the lock on v19.
   - **A Word session on any version refuses the send.** Before the send, every session (the top of `editorFile` and
     each `editorFile.sessions.v<n>`) is synced with SharePoint `{documentId, op: 'sync', version: <n>}`. A failed sync
     names the version ("Could not check v<n> of <title> ..."). A live session on any version refuses the send, naming
     the person and the version ("<name> has v<n> of <title> open in Word. ..."). Run 6af484dd29300a4a57611c4a.
   The v19 code for both is in `scratchpad/d561/signing.new.u.txt` (the `sessionsOf` helper in two steps, and the
   patched `pickVersion`).
2. **DocuSign actions (LB-521): left alone.** Its owner fixes the compile error (12 DocuSign steps without `domain` and
   `account_id`). After that, the LB-561 tasks there (refuse a send while any version has a Word session, before the
   envelope; with no version named, send the latest that is not a comparison) can be re-applied. The draft is in
   `scratchpad/d561/dsactions.new.u.txt`. The comparison refusal there is dropped, following decision 1.
3. **"A kept comparison is made again when opened": deferred to a follow-up ticket.** Not built here.

Still open in this slice: **a Word edit clears that version's approval.** The Approval side is built (`clear` with
`from: word` clears an approved version and asks nobody: run ap-clear-v3-word). The call from the Word path belongs to
Legal Document \| Add (task:add-brings-words-from-word-into-their-version, builder C): `{documentId, op: 'clear',
version: <the version the words went into>, from: 'word'}`.

**Ready to deploy, when the person who deploys decides:** Approval v1, Record Edit v3, Export v6, Clean Copy v6,
Compare v13. Not Signing v19.

## What callers must send (contracts for the other builders)

- Page saves (builder A/B): Record Edit `{documentId, revision, version}` on every save that wrote words (typing,
  Apply, Undo, Accept, Reject). Read `versions[i].askRestart` for the leave-ask and the next-open ask; after the person
  picks Restart approval or Keep it, call Approval `{documentId, op: 'asked', version}`; Restart approval is today's
  `withdraw` then `ask`.
- Word (builder C, Add): Approval `{documentId, op: 'clear', version, from: 'word'}` when Word's words come back.

## Regression check

- Callers of the changed automations: Record Edit, the request page's saves (app), Approval's existing ops (ask,
  approve, changes, remind, reassign, cancel, withdraw, replace: unchanged except the mark drop); Export: the app's
  download, DocuSign actions (the PDF per version); Clean Copy: the email
  flow; Compare: the app and the agent; Signing: the app's send dialog, DocuSign actions, DocuSign Sync, the DocuSign
  Event automations.
- A document with no `artifactId` on any version entry and no `editorFile.sessions` (every row today) takes exactly
  today's path in every reader: runs ex-legacy-v1, ex-legacy-v4 read the same paths as before.
- Approval with op `clear` against the deployed v0 answers ok false and writes nothing, so Record Edit v3 is safe to
  deploy before Approval v1, and Approval v1 is safe alone (no caller sends `clear` yet).
