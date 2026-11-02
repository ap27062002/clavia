# playbooks-reviewer-3: working notes (review round 3 of 3)

Fresh agent. Wrote no page. Did not do rounds 1 or 2. Edited no page.
Findings are in prd-work/review/playbooks-round-3.md. These notes hold the lists behind the counts.

## Order of work
1. Read reviewer.md, STRUCTURE.md, CONTRACT.md, the plan head, the check output, rounds 1 and 2.
2. Re-checked the 27 blocking findings of rounds 1 and 2 against the pages.
3. Own pass: started_from of every action page (script plus hand reads), versions, today sample,
   PM rows 192-232, rule pairs, Ready cases.
4. Only then read the owners' fix notes (playbooks-writer round 6, front-pages fourth pass). They do
   not change any finding.

## today rows read in the code (37)

Rules (28; * = round 2 read it too):
- e-playbook.r.the-agent-writes-it-and-this-app-only-reads-it
- obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself
- obj-lb-playbook-version.r.a-version-never-changes
- obj-lb-playbook-version.r.the-author-is-the-platform-stamp
- obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version
- obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live * (the dead `problems` branch read too)
- obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything
- obj-lb-playbook.r.the-owner-is-who-created-it
- obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first
- obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened
- obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes *
- obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so
- obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts *
- obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries
- obj-lb-playbook.lb-playbook-duplicate.r.today-clone-names-it-cloned
- obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys *
- obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version *
- obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone *
- obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows
- obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so
- obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy
- obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first *
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why *
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import
- obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook
- obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped *

Ripple rows (9, none read by round 2): duplicate ~l.owner, ~l.last-editor, ~l.shared-with,
~l.old-member-owner, ~l.source-eb-playbook, ~l.source-eb-artifact, ~obj-lb-playbook-clause.l.playbook;
archive-delete ~canvas.l.playbook; import-from-eb ~l.source-eb-playbook.

All hold in the code. Read with the lines around: live:playbook.duplicate.v2.ts:380 (the plan step
and every refusal), :410-:475 (the three writes); live:playbook.import_from_eb.v3.ts:459 (map, new
and update rows, no version rows since LB-209), :478-:600; live:playbook.publish.v3.ts:304;
backend 6ae182ccf0959a6e5a711f6f_1.json (owner check, the delete steps); 6ae1882cc683b83e439326f7_1.json
(before-row key, stepError STOP); 6ae1a21ce88be842a131aa2f_1.json:28; fe deleteWithUndo.ts:70-100,
PlaybookArtifact.tsx:290-345, ConfirmDeletePlaybook.tsx, useClonePlaybook.ts, PlaybooksListScreen.tsx:100-235,
PlaybookAgentThread.tsx:340-410, usePlaybookEditor.ts:188-255, playbookAccess.ts:1-20.

## Cases tried (one per action)
1. create: Given Nora, Non-Legal, calls create directly. Then refused (r.only-the-legal-team-creates). Answered.
2. rename: Given Supplier NDA archived, Ana renames it to a live name. Then allowed (rename.md:128). Answered; but the sheet's title on an archived sheet: r3.08.
3. edit-description: Given the playbook archived, Ben types a description. States allow it, journeys say no control writes: r3.08.
4. set-audience: Given Ben, an editor, calls set-audience directly. Then refused (r.only-the-owner-sets-who-can-view). Answered.
5. set-link-name: Given a first publish refused for an empty Starting Position. Then the link name goes back (r.a-failed-publish-keeps-no-link). Answered.
6. change-owner: Given Lena hands Vendor MSA to Nora. Then refused (r.who-may-be-the-new-owner). Answered.
7. save-chat-id: Given Ana and Ben start the first chat at once. Then the first stored stays (r.two-first-chats-at-once). Answered.
8. archive-archive: Given Ben's sheet open when Ana archives. Then his save is refused (read-only rule). Answered.
9. archive-delete: Given Ben's sheet open on Ana's never-published draft when her delete is sent. When Ben adds a clause. Then? A clause row for a gone playbook; no rule: r3.06.
10. archive-unarchive: Given Ben, an editor, on the archived playbook. When Ana restores to drafts. Then Ben still sees it (pm:230); the unarchive page's prose says otherwise: r3.02.
11. duplicate: Given Lena, an Admin, opens Ana's draft. When she presses Clone. Then refused by the automation, while the screen offers Clone: r3.12.
12. import-from-eb: Given Ana types on the sheet during a reply. When the reply's canvas is older than her save. Then the decided rule still brings it in: r3.05.
13. on-clause-change: Given a real delete. Then no stamp, no error (r.a-gone-playbook-is-not-stamped). Answered.
14. restore-version: Given Ben typed into a clause Ana's restore removes. Then refused, typing kept (r.an-edit-to-a-removed-clause-is-refused). Answered.
15. publish: Given a playbook with no clauses. Then refused (pm:232). Answered.
16. clause add: Given the playbook archived, the agent adds a clause in the chat. Then the import is skipped (r.an-archived-playbook-takes-no-import). Answered.
17. clause edit: Given Lena, an Admin and not an editor. When she calls edit directly. Then refused (r.every-write-checks-the-editor). Answered.
18. clause remove: Given a clause a review cites. Then removed; the review reads its pinned version; the foreign key must let it go (finding). Answered.
19. clause rename-section: Given an archived playbook. Then refused (read-only rule). Answered.
20. clause reorder: Given a search typed in the sheet's bar. Then no grip (r.nothing-is-carried-while-searching). Answered.
Plus, for who may see: Given Vendor MSA published Restricted to Nora and Ben may open its chat. When Ben opens it. Then? c.may-see says no, c.may-edit says yes: r3.04.

## PM rows 192-232
Each row is cited in scope (script count per row, 2 to 40 cites). Read by hand against the page
that owns it. Old words found: row 230 against obj-lb-playbook/00-about.md:27 (r3.01) and
lb-playbook-archive-unarchive.md:58 (r3.02); rows 225 and 230 against the two playbook-sharing
decisions (r3.03). Row 207 is carried with an added branch (r3.05). Row 230 covers draft and
archived only, so the published case is open (r3.04). Rows 229-232, added after round 2, are carried.
