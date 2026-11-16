---
slice: slice.legal-request-signed-moves-itself
round: 1
status: done
checked: [legal-activity.legal-intake-update-field~legal-activity.history.thread, legal-activity.legal-intake-update-field~legal-request.history.activity, legal-activity.legal-intake-update-field.k.signed-before-the-move, legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test]
skill_version: git:3c1df3f5 files:a85c1012
---

# Case review: slice.legal-request-signed-moves-itself, round 1

Rows checked: 4. One-way rows checked: 3 of 3. No row is named by a `no one is part way through` line. Sample of the
other rows (sections 3 to 7, file order): 7 rows, number 5 is legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test.

What was checked, row by row:
- `~legal-activity.history.thread` (one-way, copy): holds. Update Field v12 still writes the same line, copying the actor
  (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Map line = [requestId: str(rec.id), who: [userId: userId, name: userName]"),
  and the change removes only two callers on screen. q.obj-lb-request-embedded-people-kept-for-ever is answered
  (book:part-4-requests/obj-lb-request/00-about.md "the keeping decision stands as it is, and the wider exposure is accepted knowingly").
- `~legal-request.history.activity` (one-way, copy): holds. Copies match the book's history row; the automatic move's
  line is the signing run's, which hp.live-move-not-in-saved-export sends out of slice.
- `k.signed-before-the-move` (one-way, unknown): holds. Update Field still lets a person close such a request by hand
  only when every document is signed (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "unsigned documents; pass force=true to mark it"),
  so the recommended option works; the one-time move is a data move into the final status, so one-way is right. One gap in the question's framing (r1.02).
- `k.status-filter-replaces-open-test` (two-way, unknown): holds. requestWhere pushes the open leaf only in Open,
  Unassigned and Assigned to Me, and ANDs picked statuses on top
  (fe:data/intakeRecords.ts "if (filters.view === 'open' || filters.view === 'unassigned' || filters.view === 'mine') {");
  the unassigned and mine leaves are separate pushes that stay; the removed leaf is unconditional. Every status picked
  is already listed under All, so widening what the three views list shows nobody a request they could not already reach: two-way holds.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-activity.legal-intake-update-field.k.same-time-as-last-signature | unclear | outside sample. The reason says the automatic move stands, but the slice's own hard part says the re-read does not close the race: slice:hard-parts.md "Update Field's stale-write guard narrows the window without closing it" against slice:cases.md "so the automatic move stands". A person's Cancel whose re-read lands before the signing run's write, and whose write lands after it, overwrites done. Fix: say the re-read narrows the window, name hp.last-signature-crosses-a-person-move, and keep the leftover window on the signing run's page | no | fixed |
| r1.02 | legal-activity.legal-intake-update-field.k.signed-before-the-move | unclear | The question treats the stuck requests as only those signed before the move went live, but the same stuck state keeps arising after it: slice:hard-parts.md "Legal Document Change hard-deletes a document without calling the signing run". With the banner gone, a request whose last unsigned document is deleted also stays at Out for signature with everything signed. Fix: add one sentence to q.legal-request-requests-signed-before-the-move saying a one-time run does not cover requests stuck later by a delete, so legal closes those by hand either way until slice.legal-document-signing-run-page handles it | no | fixed |
