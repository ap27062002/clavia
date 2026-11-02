# Review round 2: part-2-playbooks

Reviewer: playbooks-reviewer-2, a fresh agent. I wrote no page of this book and did not do round 1.
Date: 2026-11-02. Read: `agents/reviewer.md`, `STRUCTURE.md`, `CONTRACT.md`, the plan, the inventory,
`prd-work/check/playbooks-round-2.txt`, round 1's review. I read the owners' notes only after my own
pass, to re-check round 1. The book was built in a scratch copy (build.py exit 0, no page changed);
no page in the repo was edited.

## Counts

| what | count |
|---|---|
| action pages checked | 20 of 20 |
| `started_from` sources opened | 47 of 47 refs on the 20 pages: each one is a row of `screens/part-2-playbooks.md` that names the action, and its code quote is on its line. 16 of them read in the code by hand (title menu, Publish button, Restore to drafts, Clone, list row, import hook, routes). Plus the 9 `started_by` ids of on-clause-change |
| automations checked for version | 9 saved (`backend/entities/WORKFLOW_DEFINITION`) and 6 live (`prd-work/spec/live-2026-11-02`). Every page now cites live import v3, restore v2, duplicate v2, publish v3, read_playbooks v7, get_playbook_by_name v6, except one row (r1.16) |
| `today` rows sampled | 35 of 68 (57 `today` rules and 11 `today` ripple rows), 51%, across all 4 thing folders. Every refusal and number in them read in the code with the lines around it (list below) |
| every `fe:`, `be:`, `live:`, `pm:` quote in scope checked by script | 934 quotes, 0 off their line (4 hits are only the `\|` escape in a table) |
| cases tried (one Given/When/Then per action) | 20 (in prd-work/notes/playbooks-reviewer-2.md) |
| `pm:` quotes opened | every row 192-229 read by hand against the page that owns it, and searched for old words elsewhere |
| eye-read controls checked | 0: the inventory is a code inventory and has no `read_by_eye` list |
| "silent" claims searched again | 0: no decision in scope says the reference is silent |

`today` rows read in the code: e-playbook.r.a-gone-agent-playbook-is-skipped; clause r.a-section-is-the-name-its-clauses-share, r.order-is-worked-out-on-each-save, r.at-most-four-fallbacks, r.typing-saves-after-700-ms, r.the-sheet-reads-up-to-300-clauses, r.the-sheet-counts-its-clauses, r.another-writer-shows-once-nothing-is-unsaved; version r.numbers-are-unique-per-playbook, r.the-snapshot-holds-the-playbook-as-it-read, r.the-versions-list-reads-up-to-100; publish r.publish-writes-a-version-and-sets-it-live, r.the-typing-is-saved-first, r.no-publish-while-sharing-is-off, r.an-unknown-playbook-is-refused, r.a-blank-or-long-key-is-refused, r.more-than-500-clauses-is-refused, r.nothing-new-holds-publish-changes-back, r.the-playbook-is-set-live-by-its-key, r.the-dialog-waits-while-it-publishes; playbook r.the-browser-writes-the-row-itself, r.the-list-reads-200-and-shows-25-at-a-time, r.the-list-figures, r.a-link-opens-one-playbook, r.the-agent-tools-read-live-playbooks, r.the-agent-reads-the-current-name-and-description; delete r.undo-after-the-send-is-too-late, r.only-the-owner-deletes, r.a-gone-playbook-is-refused; unarchive r.today-a-published-one-goes-back-live, r.only-the-owner-restores-to-drafts; duplicate r.someone-else-copies-only-the-published-version, r.the-clauses-are-copied-under-new-keys, r.the-owner-saves-before-a-clone; import r.the-browser-tags-our-row-first, r.a-skipped-import-says-why; on-clause-change r.a-row-with-no-playbook-is-skipped, r.a-bulk-write-stamps-once-per-row; ripple delete~canvas.l.playbook, duplicate~shared-with. All hold in the code, conditions included. The one rule whose prose says more than its code is r2.10.

## Round 1 findings, checked again

| id | now | evidence |
|---|---|---|
| r1.01 | fixed | journeys.md:149 "The name menu shows no Clone"; step 2 refuses Nora's copy (r.only-legal-may-copy) |
| r1.02 | fixed | journeys.md:109 "the import runs for Ben, who may edit Vendor MSA. Data protection is now on the sheet" |
| r1.03 | fixed | journeys.md:111 "It only opens Vendor MSA in the canvas, and nothing is brought in a second time" |
| r1.04 | fixed, one line left | the rule now says obj-lb-playbook/00-about.md:168 "the sheet's save and the import's tag write start from the row as the screen last read it", with x.a-stale-tab-puts-back-the-draft and the decided r.a-write-changes-only-what-was-edited. The prose above it still says the old thing: r2.10 |
| r1.05 | fixed | lb-playbook-archive-delete.md x.two-tabs-delete-at-once "its tab shows the automation's own words, "No playbook found with key <its key>"" |
| r1.06 | fixed | lb-playbook-import-from-eb.md r.an-archived-playbook-takes-no-import; obj-lb-playbook-clause/00-about.md r.an-archived-playbooks-clauses-are-read-only now names "a Restore version" and the import |
| r1.07 | fixed | lb-playbook-restore-version.md r.an-archived-playbook-is-not-restored "refuse, write nothing, and say "Restore it to a draft first."" |
| r1.08 | fixed | lb-playbook-import-from-eb.md r.a-taken-live-name-is-not-brought-in; unarchive now always lands on draft, so it no longer clashes |
| r1.09 | fixed | remove.md r.a-clause-a-review-cites-is-removed-too: "that key must let the clause row go", finding f.review-clause-fk-blocks-clause-delete, proof x.a-cited-clause-goes |
| r1.10 | fixed | set-audience.md:42 "**When** the owner presses Publish or Publish Changes"; obj-lb-playbook/00-about.md "**If** the owner publishes a playbook that is archived" |
| r1.11 | fixed | archive-archive.md:258 k.same-time -> r.archiving-an-archived-playbook; unarchive k.same-time -> r.only-an-archived-playbook-is-restored |
| r1.12 | fixed but wrong | r.two-restores-at-once answers two restores and the restorer's own typing. Another editor's waiting typing is still n/a, with a reason that is not a reason: r2.09 |
| r1.13 | fixed but wrong | r.a-playbook-with-no-clauses-is-refused now exists, but it was decided through the two-way delegation although it was an option of a one-way question: r2.07 |
| r1.14 | fixed | obj-lb-playbook/00-about.md:68 s.draft "and an Admin on the Legal team may read it (... r.an-admin-reads-drafts-too ...)" |
| r1.15 | fixed | chat-thread/00-about.md:73, canvas/00-about.md:87, legal-request/00-about.md:133, obj-lb-contract-review-clause/00-about.md:54 now name obj-lb-playbook / obj-lb-playbook-clause and copy part 2's end-of-life answers |
| r1.16 | **not fixed** (half) | obj-lb-playbook/00-about.md section 10 now cites live files. obj-lb-playbook-version/00-about.md:360 still says "be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "playbook.publish"" while live:playbook.publish.v3.ts is newest. Blocking (stale). Owner: playbooks-clause-writer |
| r1.17 | fixed | screens/part-2-playbooks.md:270 "q.obj-lb-playbook-new-controls-place is answered, and dec.2026-11-02.playbook-new-controls-place carries it" |
| r1.18 | fixed | archive-delete.md:438 t.deleted-toast is now `no` |
| r1.19 | fixed | screens:259 names r.anyone-who-may-see-opens-every-version and its decision |
| r1.20 | fixed | version/00-about.md r.the-author-is-the-platform-stamp "write only the fixed words "Unknown user" in `by_label`" |
| r1.21 | fixed | publish r.publish-writes-a-version-and-sets-it-live "named "Version <number>", unless the call sends a change note" |
| r1.22 | fixed | change-owner.md r.where-the-new-owner-is-kept quotes pm:answers.md:229 |
| r1.23 | fixed | deleted-link.md now cites q.obj-lb-playbook-history-kept-for; the second reading is q.conv-deleted-link-person-not-named (see r2.13) |
| r1.24 | fixed | screens "### Playbooks routes" has Normal, Empty, Error and Deleted linked item lines |
| r1.25 | fixed | journeys.md step 23 now presses Undo after the 6 s send (but see r2.16) |
| r1.26 | fixed | journeys.md step 16 "Visible to starts on the default this app is set to (today Everyone at the workspace)" |

Recheck counts: **23 fixed, 1 not fixed (r1.16), 2 fixed but wrong (r1.12, r1.13).**

## New findings

Owners are by folder, as in the plan's section 12.1: `obj-lb-playbook/` is playbooks-writer's;
`obj-lb-playbook-clause/`, `obj-lb-playbook-version/`, `e-playbook/`, the screens page and
`conventions/deleted-link.md` are playbooks-clause-writer's; `journeys.md` is the journey writer's;
`part-0-front/` and the decisions are front-pages'.

| id | page | kind | evidence (path:line "quote") | blocking | owner |
|---|---|---|---|---|---|
| r2.01 | part-2-playbooks/obj-lb-playbook/00-about.md (r.editors-are-the-owner-and-chat-openers) | wrong-fact | obj-lb-playbook/00-about.md:414 "and shall let anyone else who may see it only read it and clone it". "Anyone else who may see it" takes in a Non-Legal viewer. The PM says pm:answers.md "only Legal may clone: a clone is a kind of create, so a Non-Legal person cannot clone a playbook", and lb-playbook-duplicate.md r.only-legal-may-copy follows it. Two decided rules on one question give two answers for Nora | yes | playbooks-writer |
| r2.02 | part-0-front/actors.md:23 (actor.requester) | not-carried | actors.md:23 "In Playbooks a Non-Legal person may only view the playbooks shared with them, and may clone one". pm:answers.md "a Non-Legal person cannot clone a playbook" | yes | front-pages |
| r2.03 | part-2-playbooks/obj-lb-playbook-clause/00-about.md:577 (keep rule obj-lb-playbook-clause.keep.with-the-playbook) | not-carried | the keep rule says "Restoring a version deletes the clauses that version does not hold, except a clause a contract review still names, which is kept. Bringing the agent's playbook in deletes the clauses ... and it does not check whether a review names them". That is today's code. The PM decided pm:answers.md "a clause a review cites is removed from the draft, by hand, by Restore and by the agent's import alike". dec.2026-11-02.playbook-versions-and-history does not list this keep row in `changes` | yes | playbooks-clause-writer |
| r2.04 | part-2-playbooks/obj-lb-playbook/00-about.md (c.may-see against c.may-edit); journeys.md (Ben steps 17-18) | missing | 00-about.md:159 c.may-see "A draft and an archived playbook are the owner's alone, besides an Admin". 00-about.md:160 c.may-edit "the person owns it, or the person may open the chat behind it" (pm:answers.md:92). So an editor who is not the owner may change a draft he may not see. The pages build on both readings: archive-archive.md:247 "the playbook's chat keeps its address and still opens for an editor"; journeys.md:121 Ben on an archived playbook "the sheet is read only, with no control that writes"; journeys.md:122 "Ben can edit the draft again". No rule says whether a chat opener sees the owner's draft or archived playbook. This is a permissions door, so a PM question, not the delegation | yes | playbooks-writer (question), then journey writer |
| r2.05 | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md:246 (ripple ~canvas.l.playbook) | wrong-fact | "the owner still sees it, and anyone else gets the no-access page on the next read, because an archived playbook is the owner's alone". The decided r.an-admin-reads-drafts-too says "let them see every playbook, draft, published or archived" (pm:answers.md "an admin sees every playbook, draft or live"). An Admin is not sent to the no-access page | yes | playbooks-writer |
| r2.06 | 27 decided rules on create.md, rename.md, edit-description.md, set-audience.md, set-link-name.md, clause add.md, edit.md, remove.md, rename-section.md, reorder.md | decorative-quote | each is `decided` and its only PM source is pm:answers.md "every playbook write (clauses, name, audience, link) goes through an automation that checks the person may edit". The quote decides who checks; it says nothing of what the rules decide. Examples: add.md:68 "under the name "New section", or "New section 2", "New section 3""; set-link-name.md:83 "cut it at 40"; set-audience.md r.an-audience-change-alone-takes-no-version; rename.md r.the-dialog-offers-undo; reorder.md r.nothing-is-carried-while-searching. Several have `questions: []`. The decision reads pm:200 as moving the checks only: dec.2026-11-02.who-may-see-and-change-a-playbook.md:30 "So a blank name held back, a clashing section name refused and the 4-fallback limit stay as rules". Full list in prd-work/notes/playbooks-reviewer-2.md. Fix once: mark the behaviour as kept "as today" through one answered question (the shape q.obj-lb-playbook-restore-keeps-the-automations-checks already uses), or make these rows `today` and leave pm:200 to r.every-write-checks-the-editor | yes | playbooks-writer, playbooks-clause-writer; front-pages for the decision |
| r2.07 | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md (r.a-playbook-with-no-clauses-is-refused) | wrong-fact | decided through the two-way delegation (q.obj-lb-playbook-version-publish-empty-details is `door: two-way`, pm:answers.md:224 covers only "the small two-way questions"). But the same choice was an option of the one-way question: lb-playbook-publish.md:671 "options: [refuse a clause with no Starting Position, ...; refuse only a playbook with no clauses]" with lb-playbook-publish.md:674 "door: one-way". The PM picked the first option, not this one. The second source is decorative: lb-playbook-publish.md:233 pm:answers.md "nothing is published until they are filled in" is about clauses with no Starting Position, not a playbook with none. What reaches reviews is a one-way door, so it needs a PM answer | yes | playbooks-clause-writer |
| r2.08 | part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md; journeys.md:94 | missing | Ready case "the linked thing is gone" has no rule. A real delete removes the clause rows and then the playbook row (be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Remove its clause rows", :1321 "Remove the playbook row"). Each clause delete starts the trigger, which updates the playbook row by key (6ae1882cc683b83e439326f7_1.json:379 "Stamp the playbook's edit time", its step set to :376 "\"stepError\": \"STOP\""). No rule says what the stamp does when the row is gone by then: fail, skip, or write a row back. Yet journeys.md:94 asserts "the stamp runs once for the removed clause and shows no error anywhere. No row for the copy is left in the list". An inventory action | yes | playbooks-writer; then journey writer |
| r2.09 | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md:347, lb-playbook-archive-archive.md:263 (k.changed-while-open) | missing | restore: "n/a: not built yet; the sheet already re-reads after an automation writes, and saves typing first, which the new control is to reuse under conv.not-built-yet". archive: "n/a: not built yet; whether an open sheet re-reads the status after an archive is the developers' call under conv.not-built-yet". conv.not-built-yet is about controls that do nothing (not-built-yet.md:13), not a reason a case does not apply. Part of each case has a rule the row should cite (obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved; r.an-archived-playbooks-clauses-are-read-only). The part with no rule: Ben has typed into a clause the restore then removes; his sheet still holds the old row and saves on top of it (fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)"). Does the edit fail, come back as a clause, or get lost? The remainder of r1.12 | yes | playbooks-writer |
| r2.10 | part-2-playbooks/obj-lb-playbook/00-about.md:62-63 (section 2 prose) | wrong-fact | "A write that leaves a field out blanks it, so the browser reads the row again just before it writes". The rule on the same page, fixed for r1.04, says the opposite for two writes: 00-about.md:168 "the sheet's save and the import's tag write start from the row as the screen last read it" (fe:clavia/playbooks/usePlaybookEditor.ts "const current = rowRef.current") | yes | playbooks-writer |
| r2.11 | part-2-playbooks/obj-lb-playbook/set-audience.md (r.only-the-owner-sets-who-can-view) | unclear | `decision: dec.2026-11-02.playbook-versions-and-history`, `questions: []`. Its only PM source is pm:answers.md:228, which answers q.obj-lb-playbook-version-who-publishes, and that question is carried by dec.2026-11-02.who-may-see-and-change-a-playbook (lb-playbook-publish.md, its answer line). Point it at the decision and question that own row 228 | no | playbooks-writer |
| r2.12 | decisions/dec.2026-11-02.playbook-new-controls-place.md; obj-lb-playbook/00-about.md (q.obj-lb-playbook-new-controls-place) | unclear | the decision says :22 "decided_by: Saumya Pandey (delegated in chat 2026-11-02); step: recommended". The question block says "who: the project owner" and 00-about.md:1144 "the lead's call on 2026-11-02 ... (decided_by: project owner lead call 2026-11-02; step: recommended)". One person decided it; the book names two | no | playbooks-writer, front-pages |
| r2.13 | conventions/deleted-link.md (r.a-person-not-named-reads-unknown-user) | unclear | the rule is for every screen of the app (deleted-link.md section 1, "for the whole app"). Its only decision is the delegation pm:answers.md "the small two-way questions of part-2-playbooks". A Playbooks delegation decides a rule for parts 1, 4 and 7 too. Say it holds for part 2 only, or ask | no | playbooks-clause-writer |
| r2.14 | rename.md:110 (r.how-a-live-name-is-compared); lb-playbook-restore-version.md (r.an-archived-playbook-is-not-restored); obj-lb-playbook-clause/00-about.md (r.an-archived-playbooks-clauses-are-read-only) | unclear | decided rules fix screen words no PM row or code holds: "say "Another live playbook already has this name.""; "say "Restore it to a draft first.""; and a sheet line "This playbook is archived. To change it, restore it to a draft first." (pm:answers.md:226 asks for read only, not for a line). The clause page says the developers may change the words; the other two do not | no | playbooks-writer, playbooks-clause-writer |
| r2.15 | screens/part-2-playbooks.md:260 (screen.playbook-artifact.clone), :265 (restore-version) | unclear | :260 Clone is "the owner's, and the only item for anyone else on the Legal team", but the same menu gives an Admin Change owner, every viewer Versions, and an editor Restore version. :265 words "Restore, on an older version", while the rule and the journeys say "Restore version" (lb-playbook-restore-version.md r.restore-version-sits-in-the-title-menu "offer Restore version") | no | playbooks-clause-writer |
| r2.16 | journeys.md (journey.ana-archives-restores-and-deletes, step 23); lb-playbook-archive-delete.md (r.the-delete-waits-out-a-6-second-undo) | unclear | the message and the send use one timer length (fe:clavia/playbooks/deleteWithUndo.ts "duration: UNDO_MS,"), so the message closes when the delete is sent. Undo after the send is reachable only while the pointer holds the message open (the toast is `sonner`, deleteWithUndo.ts:11, which pauses on hover). The step should tell the tester to hold the pointer on it; the rule's "for 6 seconds" is "at least 6 seconds" | no | journey writer, playbooks-writer |
| r2.17 | part-1-chat/chat-thread/playbook-thread.md:39 against obj-lb-playbook/change-owner.md, save-chat-id.md | unclear | part 1: "shall return the conversation already in the list under that handle, unchanged, rather than build a second one" (handle `pb-ses-` + playbook id). Part 2 decided: change-owner r.the-chat-after-a-hand-over "the new owner's first Edit with chat starts a new chat"; save-chat-id r.a-deleted-chat-clears-the-id "the next Edit with chat starts a new chat". With one handle per playbook, the part-1 rule needs a decided twin or a note | no | integrator (part 1's owner) |
| r2.18 | lb-playbook-restore-version.md:11 (front matter); q.obj-lb-playbook-restore-keeps-the-automations-checks | unclear | `writes_fields` still lists obj-lb-playbook.f.status, but no decided rule lets a restore write the status now (archived is refused; a never-published playbook that is not archived is already a draft). The answered question still says "set a never-published playbook to draft" | no | playbooks-writer |
| r2.19 | obj-lb-playbook/00-about.md:340 | unclear | "A draft stays private until it is published, as dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat settled". That decision now says on top "no row carries it" (pm:answers.md:227). The live decision dec.2026-10-31.playbook-publish-follows-chargepoint keeps that point ("a draft is private"); cite it | no | playbooks-writer |
| r2.20 | screens/part-2-playbooks.md (New Playbook rows); journeys.md:151 (Nora step 3) | unclear | the screens say "Who may create is the Legal team only ... Today both ways are offered to anyone signed in". No rule says whether a Non-Legal person still sees New Playbook and is refused, or never sees it. The journey has Nora press it | no | playbooks-writer |

## Counts by kind (new findings)

| kind | count | blocking |
|---|---|---|
| invented | 0 | 0 |
| stale | 0 (r1.16 is still open) | 0 |
| wrong-fact | 4 (r2.01, r2.05, r2.07, r2.10) | 4 |
| missing | 3 (r2.04, r2.08, r2.09) | 3 |
| screen-text | 0 | 0 |
| decorative-quote | 1 (r2.06, 27 rules) | 1 |
| not-carried | 2 (r2.02, r2.03) | 2 |
| unclear | 10 (r2.11-r2.20) | 0 |
| **all** | **20** | **10** |

**Blocking still open after this round: 11** = the 10 new ones + r1.16. (The open parts of r1.12 and
r1.13 are r2.09 and r2.07, not counted twice.)

## What held up

- **No invented action.** All 47 `started_from` refs name an index row that calls this action, and its
  quote is on its line. The 12 `ours: no-code-yet` pages each start from a not-built control that
  quotes its PM row, or from a control the code draws.
- **Today rules are sound.** 35 of 68 `today` rows read in the code, refusals and numbers included
  (the 120-letter key, the 500 caps, the owner checks, the 700 ms save, 200/25/300/100, the newer-wins
  test, the restore refusals). None fails. 934 quotes are all on their line.
- **PM rows 192-229.** Each is carried on the page that owns it. Rows 228 and 229, added after round 1,
  are carried (r.only-the-owner-publishes, r.where-the-new-owner-is-kept). The old words left are
  r2.01, r2.02 and r2.03.
- **The four repointed link rows** match part 2's ripple rows for delete and archive.
- **Versions.** Every live automation is cited at its newest file, except the one row in r1.16.
