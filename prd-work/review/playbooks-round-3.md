# Review round 3: part-2-playbooks

Reviewer: playbooks-reviewer-3, a fresh agent. I wrote no page of this book and did not do rounds 1
or 2. Date: 2026-11-02. This is the last round (3 of 3).
Read: `agents/reviewer.md`, `STRUCTURE.md`, `CONTRACT.md`, the plan, the inventory,
`prd-work/check/playbooks-round-3.txt`, the round 1 and round 2 reviews. I read the owners' notes
only after my own pass. No page was edited.

## Counts

| what | count |
|---|---|
| action pages checked | 20 of 20 |
| `started_from` sources opened | 45 of 45 refs on the 20 pages. Each is a row of `screens/part-2-playbooks.md` whose action cell names this action, and its quote was found on its line by script. 14 read in the code by hand (reply card, details-page Clone, title menu Clone, confirm-delete-section, drag grip, Add New Section, Share Invite, list Duplicate, list Delete, Restore to drafts, header Publish, Rename, import reply-done, confirm Delete). Plus the 9 `started_by` ids of on-clause-change. 8 pages not in the inventory `actions` are all `ours: no-code-yet` and start from a control the code draws or a **not built** row with its PM quote |
| automations checked for version | 17 saved files cited in scope: each has one version on disk. The 6 live files (import v3, restore v2, duplicate v2, publish v3, read_playbooks v7, get_playbook_by_name v6) are cited, never their older saved JSON. One cite of saved Ask Clavia v3 (obj-lb-playbook/00-about.md:958) is a history note, not a rule source |
| `today` rows sampled | 37 of 69 (57 `today` rules, 12 `today` ripple rows): 54%. 30 of the 37 are rows round 2 did not read. Every refusal and number in them read in the code with the lines around it (list in prd-work/notes/playbooks-reviewer-3.md) |
| cases tried (one Given/When/Then per action) | 20 (in prd-work/notes/playbooks-reviewer-3.md) |
| `pm:` quotes opened | rows 192-232, all 41: each cited in scope (288 cites by script), each read by hand against the page that owns it, and its old words searched for across the scope |
| eye-read controls checked | 0: the inventory is a code inventory and has no `read_by_eye` list |
| "silent" claims searched again | 0: no decision in scope says the reference is silent |

## Rounds 1 and 2, checked again (blocking findings)

| id | now | evidence |
|---|---|---|
| r1.01 | fixed | journeys.md Nora step 1 "The name menu shows no Clone"; step 2 refuses her copy |
| r1.02 | fixed | journeys.md Ben step 5 "the import runs for Ben, who may edit Vendor MSA" |
| r1.03 | fixed | journeys.md Ben step 7 "It only opens Vendor MSA in the canvas, and nothing is brought in a second time" |
| r1.04 | fixed | obj-lb-playbook/00-about.md r.the-browser-writes-the-row-itself "the sheet's save and the import's tag write start from the row as the screen last read it" |
| r1.05 | fixed | lb-playbook-archive-delete.md x.two-tabs-delete-at-once shows the automation's own words |
| r1.06 | fixed | lb-playbook-import-from-eb.md r.an-archived-playbook-takes-no-import; clause read-only rule names the import |
| r1.07 | fixed | lb-playbook-restore-version.md:158 "refuse, write nothing, and say to restore it to a draft first" |
| r1.08 | fixed | lb-playbook-import-from-eb.md r.a-taken-live-name-is-not-brought-in |
| r1.09 | fixed | remove.md:224 "the store's foreign key on that key must allow the clause row to go" |
| r1.10 | fixed | set-audience.md:42 "**When** the owner presses Publish or Publish Changes" |
| r1.11 | fixed | archive-archive.md:258 and unarchive k.same-time name the refusal rules |
| r1.12 | fixed | restore-version.md r.two-restores-at-once and r.an-edit-to-a-removed-clause-is-refused (the r2.09 half too) |
| r1.13 | fixed | lb-playbook-publish.md:232 pm:answers.md "publish refuses a playbook with no clauses at all" |
| r1.14 | **fixed but wrong** | s.draft and s.archived now say "Only the owner and its editors see it". Section 1 was patched for the Admin only: obj-lb-playbook/00-about.md:27 "A draft is private to its owner, though an Admin on the Legal team may read it." Row 230 came after and the line was not carried: r3.01 |
| r1.15 | fixed | the 4 link rows match part 2's ripple rows (see "What held up") |
| r1.16 | fixed | no page cites saved import v1, restore v1, duplicate v1 or publish v2; obj-lb-playbook-version/00-about.md cites live:playbook.publish.v3.ts |
| r1.17 | fixed | screens/part-2-playbooks.md:270 "q.obj-lb-playbook-new-controls-place is answered" |
| r2.01 | fixed | obj-lb-playbook/00-about.md:417 "clone it only when they hold a Legal role" |
| r2.02 | fixed | actors.md:23 "may not clone one (pm:answers.md:225 ...)" |
| r2.03 | fixed | clause/00-about.md:576 "a clause a contract review cites goes too ... Today restore still keeps a cited clause, a gap" |
| r2.04 | fixed (draft and archived) | PM row 230 answered it; c.may-see "A draft and an archived playbook are seen by the owner, by anyone who may edit it, and by an Admin". The published twin is new: r3.04 |
| r2.05 | fixed | archive-archive.md:246 "the owner, its editors and an Admin still see it" |
| r2.06 | fixed | all 27 rules now quote pm:answers.md "the server does the same small things the browser does today" with code quotes, under q.obj-lb-playbook-server-keeps-todays-details |
| r2.07 | fixed | the no-clauses rule quotes PM row 232 under q.obj-lb-playbook-version-publish-no-clauses |
| r2.08 | fixed | on-clause-change.md r.a-gone-playbook-is-not-stamped, with the gap f.playbook-on-clause-change-delete-unproved; journeys step 24 says it tests the target |
| r2.09 | fixed | restore k.changed-while-open -> r.an-edit-to-a-removed-clause-is-refused; archive k.changed-while-open -> the read-only rule |
| r2.10 | fixed | obj-lb-playbook/00-about.md section 2 "but the sheet's save and the import's tag write do not" |

Recheck counts (27 blocking findings): **26 fixed, 1 fixed but wrong (r1.14), 0 not fixed.**
Of round 2's unclear rows, r2.11, r2.12, r2.13, r2.15, r2.16, r2.18, r2.19 and r2.20 are also fixed;
r2.14 and r2.17 were not re-read.

## New findings

Owners are by folder, as in the plan's section 12.1: `obj-lb-playbook/` is playbooks-writer's;
`obj-lb-playbook-clause/`, `obj-lb-playbook-version/`, `e-playbook/`, the screens page and
`conventions/deleted-link.md` are playbooks-clause-writer's; `journeys.md` is the journey writer's;
`part-0-front/` and the decisions are front-pages'.

| id | page | kind | evidence (path:line "quote") | blocking | owner |
|---|---|---|---|---|---|
| r3.01 | part-2-playbooks/obj-lb-playbook/00-about.md:27 (section 1) | not-carried | prd/part-2-playbooks/obj-lb-playbook/00-about.md:27 "A draft is private to its owner, though an Admin on the Legal team may read it." The PM says pm:answers.md "anyone who may edit a playbook also sees it while it is a draft and while it is archived, besides its owner and an Admin". The same page's s.draft and c.may-see already say editors see it | yes | playbooks-writer |
| r3.02 | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md:58 (prose under r.a-restored-playbook-comes-back-as-a-draft) | not-carried | prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md:58 "A draft is its owner's alone (obj-lb-playbook.r.who-may-see-a-playbook)." The PM says pm:answers.md "an admin sees every playbook, draft or live" and pm:answers.md "anyone who may edit a playbook also sees it while it is a draft". journeys.md Ben step 18 runs the PM's answer: "Ben still sees Vendor MSA, now as a Draft" | yes | playbooks-writer |
| r3.03 | decisions/dec.2026-10-31.playbook-publish-follows-chargepoint.md:30; decisions/dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat.md:44 | not-carried | the live decision says prd/decisions/dec.2026-10-31.playbook-publish-follows-chargepoint.md:30 "Its other points still stand: a draft is private, Publish picks the audience, and a viewer may clone." The PM says pm:answers.md "a Non-Legal person cannot clone a playbook" and pm:answers.md:230 (editors see a draft). The old page repeats it as current: prd/decisions/dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat.md:44 "What this decision still holds is a draft kept private, Publish choosing the audience, and Clone for viewers. The newer decision repeats each of these" | yes | front-pages |
| r3.04 | part-2-playbooks/obj-lb-playbook/00-about.md (c.may-see against c.may-edit, for a published playbook); journeys.md | missing | c.may-see: prd/part-2-playbooks/obj-lb-playbook/00-about.md:161 "or the playbook is published and its audience takes them in". Editors are added only for prd/part-2-playbooks/obj-lb-playbook/00-about.md:161 "A draft and an archived playbook are seen by the owner, by anyone who may edit it, and by an Admin". c.may-edit: prd/part-2-playbooks/obj-lb-playbook/00-about.md:162 "the person owns it, or the person may open the chat behind it". PM row 230 names only "while it is a draft and while it is archived". So a chat opener who is not in a Restricted audience may edit a published playbook he may not see. The stories lean on an answer the book does not give: journeys.md:49 Ana publishes Vendor MSA "Restricted and adds Nora"; journeys.md:107 "Ben, reading v1 in the canvas, picks Edit with chat". A permissions door: a PM question, not the delegation (the r2.04 twin) | yes | playbooks-writer (question), then journey writer |
| r3.05 | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md:45 (r.the-newer-one-wins-with-no-warning) | wrong-fact | the decided rule says more than its PM row: prd/part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md:45 "bring it in only when the person asked for it on this page, or its canvas is newer than our playbook's last change". The PM said pm:answers.md "the agent's playbook is brought in only when its canvas is newer than our last save, and the newer one wins". The "asked for" branch is today's code, fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!askedHere && !(agent.at > (pb.updated_at ?? 0))) return": a canvas that arrived after the page opened is brought in even when it is older than the last save, so the older one wins. Either drop the branch from the decided rule (and write the code gap), or ask the PM | yes | playbooks-writer |
| r3.06 | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md (k.changed-while-open) | missing | prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md:432 "n/a: the playbook leaves the screen the moment Delete is confirmed, so no screen stays open on it; a second tab keeps its own copy until it reads again". The reason names the case it skips. An editor's sheet, or the owner's second tab, saves after the real delete: a new clause is created, fe:clavia/playbooks/usePlaybookEditor.ts "if (!have) {" then :209 "const created = await createClause(want)", a clause row naming a playbook that is gone. The PM says pm:answers.md "a real delete erases the playbook, its clause rows and its version rows". No rule says whether that save is refused or what the open sheet shows. Restore answers its twin (lb-playbook-restore-version.md r.an-edit-to-a-removed-clause-is-refused) | yes | playbooks-writer |
| r3.07 | part-2-playbooks/obj-lb-playbook/00-about.md:440 (x.a-viewer-clones-instead) | unclear | the example gives Ben Clone with only "Ben may see it and may not open its chat". Clone is for the Legal team only (r.only-legal-may-copy). Say Ben holds a Legal role | no | playbooks-writer |
| r3.08 | rename.md, edit-description.md (states) against journeys.md and the clause read-only rule | unclear | rename.md r.rename-writes-the-name and edit-description.md list `obj-lb-playbook.s.archived`, and rename.md:128 "A draft or an archived playbook may take any name". But journeys.md Ben step 17 "The sheet is read only, with no control that writes" and the clause rule "the sheet shows the clauses read only, with no control that writes". PM row 226 covers clauses only. Say whether the title and description stay editable on an archived sheet | no | playbooks-writer, journey writer |
| r3.09 | screens/part-2-playbooks.md:258 (screen.playbook-artifact.rename) | unclear | "the title menu, for the owner, on the newest version", while rename.md r.rename-writes-the-name says "When an editor renames". The Versions row flags its owner-only menu as a gap ("Today the item is the owner's alone ... a gap"); the Rename row does not | no | playbooks-clause-writer |
| r3.10 | conventions/deleted-link.md (r.a-gone-person-reads-deleted-user) | unclear | the rule is for every screen, but its only quote is pm:answers.md "playbook history rows are kept as long as the app runs; when a person is erased their id stays and the screen shows Deleted user", a Playbooks history answer. The next rule was scoped to Playbooks for r2.13; this one names no row that gives the words to parts 1, 4 and 7 | no | playbooks-clause-writer |
| r3.11 | lb-playbook-import-from-eb.md (k.who-may, r.a-new-agent-playbook-makes-a-new-draft) | unclear | a first import makes a playbook, and only prose says the Legal-only rule holds: "the same rule holds for a playbook the import makes". The k.who-may row names only r.any-editor-imports-into-the-playbook, a later import. Name obj-lb-playbook.create.r.only-the-legal-team-creates in the who-may row | no | playbooks-writer |
| r3.12 | screens/part-2-playbooks.md:260 (screen.playbook-artifact.clone) against lb-playbook-duplicate.md r.someone-else-copies-only-the-published-version | unclear | Clone is drawn "for every Legal viewer ... Change owner for an Admin". An Admin or an editor now sees a draft (rows 217, 230), and a non-owner's copy of a playbook never published is always refused (live:playbook.duplicate.v2.ts "only its owner can copy an unpublished playbook"). So they are offered a Clone that always fails. Say whether Clone is hidden on a draft for a non-owner | no | playbooks-clause-writer |

## Counts by kind (new findings)

| kind | count | blocking |
|---|---|---|
| invented | 0 | 0 |
| stale | 0 | 0 |
| wrong-fact | 1 (r3.05) | 1 |
| missing | 2 (r3.04, r3.06) | 2 |
| screen-text | 0 | 0 |
| decorative-quote | 0 | 0 |
| not-carried | 3 (r3.01, r3.02, r3.03) | 3 |
| unclear | 6 (r3.07-r3.12) | 0 |
| **all** | **12** | **6** |

**Blocking still open after this round: 6** (r3.01 to r3.06). r1.14's open part is r3.01, not
counted twice.

## What held up

- **No invented action.** All 45 `started_from` refs name a screens row that calls this action, with
  its quote on its line. The pages missing from the inventory are all `ours: no-code-yet`.
- **No stale version.** Every live automation is cited at its newest file.
- **Today rules are sound.** 37 `today` rows read in the code, conditions included (the duplicate's
  owner and published-version checks, the 500 caps, the import's update fields, the delete's owner
  check and its archive-instead toast, the stamp's before-row key). None fails.
- **PM rows 192-232.** Each is carried on the page that owns it. The old words left are r3.01-r3.03;
  the one decided rule that says more than its row is r3.05.
- **Rule pairs.** Who may publish (owner), set the audience and link (owner), archive (owner), hand
  over (owner or Admin), restore a version (owner or editor), clone (Legal), create (Legal) agree on
  every page except r3.04. Archived read-only holds for every clause writer, the import and Restore
  version; only the name and description are unclear (r3.08). Versions are made only by publish and
  duplicate on every page; import v3 writes none. Every history row holds ids only.
- **The four repointed link rows** (chat-thread.l.playbook, canvas.l.playbook,
  legal-request.l.playbook, obj-lb-contract-review-clause.l.playbook-clause) match part 2's ripple
  rows for delete, archive and clause removal.
