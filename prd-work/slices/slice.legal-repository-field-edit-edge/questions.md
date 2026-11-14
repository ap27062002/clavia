---
slice: slice.legal-repository-field-edit-edge
kind: questions
made_by: make-decisions
date: 2026-11-14
---

# Questions for the person: slice.legal-repository-field-edit-edge

1 question, blocking `legal-repository-field.edit.k.concurrent-delete`. While nobody answers, the slice
waits: today's two automations are unchanged, so a save can still land on a document that is in the
middle of being deleted (held, inside the Undo window), the same as it does today.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-field-edit-concurrent-delete-write-guard | legal-repository-field.edit.k.concurrent-delete | yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is | wait |

## q.legal-repository-field-edit-concurrent-delete-write-guard

```question
id: q.legal-repository-field-edit-concurrent-delete-write-guard
slice: slice.legal-repository-field-edit-edge
cases: [legal-repository-field.edit.k.concurrent-delete, hp.save-races-concurrent-delete]
ask: A Legal user saves a custom field in the same instant another Legal user deletes the document (a delete-hold, inside the Undo window): today's Update automation writes the field by document id alone, with no check that the document is still not held for delete, and the Delete automation's hold-write does not move Last updated, so the save's own stale-page check cannot catch the race either. May engineering add a "still not deleted" check to the save's write step, to close this race the same way the decided rule already means for a save that arrives after the delete finishes?
options: [yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is; no: accept the race as it is, since the window is milliseconds and the Undo window still lets the deleting person recover the document]
recommended: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is
default_if_no_answer: wait
reference: silent: what the reference (the PM) says about a save that lands while a document is held for delete, inside the Undo window
searched: [concurrent delete, delete-hold, race, undo window, mid-delete]
read:
- pm:request-2026-11-12-repository.md
- pm:answers.md
- prd/part-6-vault/legal-repository-field/edit.md
- prd/part-6-vault/legal-repository-document/delete.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the guard only reads deleteHeldAt, a field the Delete automation already writes today; no new field or stored shape is added
- people part way: yes, a Legal user mid-save when a delete-hold lands gets a different result under each option: refused and shown as deleted, or allowed to write while the document is held for delete
- deletes data: no, the guard itself deletes nothing; it only refuses a write, and the delete that is already in flight is unchanged either way
- sends to real people: no, nothing is emailed or messaged by either option
- money: no, nothing is charged
- law or privacy: no, no new personal data is read, written or kept under either option
- permissions: yes, it decides whether a save made by one Legal user may still land on a document another Legal user has put inside the Undo window, i.e. who may still write to a document in that window
blocks: [legal-repository-field.edit.k.concurrent-delete]
who: [product, engineering]
batch: 1
status: answered
answer: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is (dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard)
```

### 1. Restate the case
Ravi has the "Birch NDA" open on its details page and is correcting a custom field's text value.
In the same instant, Priya picks Delete on the "Birch NDA" from the list: the row leaves her list,
the Delete automation stamps `properties.deleteHeldAt` and `properties.deleteHoldId` on the document
row, and her "Birch NDA deleted." message with Undo shows. Before that hold is lifted or made final,
Ravi presses Save. The decided rule `legal-repository-field.edit.r.a-save-on-a-document-that-is-gone`
answers a save that arrives after the document is already gone for good; it says nothing about a save
that lands in this earlier window, while the document is only held, and the deleting person could
still press Undo. `legal-repository-field.edit.k.concurrent-delete` is the row this question blocks;
it was added by the hard-part judge from `hp.save-races-concurrent-delete` because no existing rule,
ripple row or same-time row answers edit-vs-delete (the book's only same-time row,
`legal-repository-field.edit.k.same-time`, points to
`legal-repository-document.r.two-people-change-one-document`, which answers edit-vs-edit, not a save
racing a delete).

### 2. Who is hurt, and how many
2 Legal users on the same document each time the race lands: the one saving a custom field (Ravi) and the one who just
pressed Delete (Priya), or whoever started the hold. Count: unknown, count on the tenant. The window
is not a fixed duration named in the book; it is however long the Update automation's write and the
Delete automation's hold-write each take to land, which the hard-part finder measured in the
automations' own step shape, not in the book. On a tenant with several Legal users working the same
small set of documents, two people touching the same document within that window is rare but not
zero; it needs no bad luck beyond ordinary overlap, since Delete needs no confirmation past its own
dialog and Save fires on Enter.

### 3. What the reference product does
Silent. This is a new app with no reference product; the PM team is the reference
(`folders.reference.aliases` names `pm`, and `reference.floor_decision` is
`dec.2026-10-27.pm-is-the-reference`). I opened the PM's request
(`pm:request-2026-11-12-repository.md`) and the PM's answer file (`pm:answers.md`) and searched them
for "concurrent delete", "delete-hold", "race", "undo window" and "mid-delete". The request answers
two things close to this case, and neither covers it:
- `pm:request-2026-11-12-repository.md` "The save is refused, nothing is written, and the page shows
  the document as deleted" — this is the already-answered case of a save on a document that is
  **already** gone (`legal-repository-field.edit.r.a-save-on-a-document-that-is-gone`), not one that
  lands while the document is only **held**, with Undo still live.
- `pm:request-2026-11-12-repository.md` "Undo, while the message is on screen, puts the document back"
  (the delete action's own rule) — this says the deleting person can get the document back; it does
  not say what a save from someone else does to that document while the hold is up.
I also opened `prd/part-6-vault/legal-repository-field/edit.md` and
`prd/part-6-vault/legal-repository-document/delete.md` in full; neither names this exact window. No
PM answer row in `pm:answers.md` covers it either. `reference_option: none`.

### 4. What our code does today
- be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "numberOfRecordsToUpdate: SINGLE" —
  the Update automation's write step, filtered by document id alone, no filter or guard on
  `properties.deleteHeldAt`. So today it writes the new field value and moves Last updated on a
  document row no matter whether a delete-hold is live on it.
- be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "updates: SET properties.deleteHeldAt
  to now, SET properties.deleteHoldId to hid" — the Delete automation's hold-write; it never sets
  `lastUpdated`. So the Update automation's own stale-page guard (comparing the page's last-known
  Last updated against the stored one, decided for the edit-vs-edit same-time case) cannot see that a
  hold just landed either: the hold-write does not move the one field that guard reads.
- Together: neither automation's write step can see the other's action landing in between. There is
  no lock between them today (hard part hp.save-races-concurrent-delete).

### 5. Options
1. **Add a check.** The Update automation's write step reads `properties.deleteHeldAt` before (or as
   part of) its write and refuses when it is set, the same way a save on an already-deleted document
   is refused: nothing is written, and the page shows the document as deleted
   (`conv.deleted-link.r.a-deleted-link-reads-as-deleted`), the same message Ravi would see if the
   document were already gone for good.
2. **Keep today.** No check is added. A save that lands while a delete-hold is live still succeeds:
   the field value and Last updated are written as usual. If the deleting person later presses Undo,
   the document comes back with that edit already on it. If they do not, the document (edit included)
   is erased with the rest of it once the hold becomes final.
There is no third, since the book names no other shape for this guard (for example, warning instead
of refusing) and nobody asked for one.

### 6. Cost to people part way through
A custom field has no part-way state of its own (book section 5, "None"), and this is not a
part-way-through-a-run case in the book's usual sense (a member, a queue). The person "part way
through" here is Ravi, mid-save, at the instant Priya's hold lands.
- **Option 1 (add the check).** Ravi's Save is refused at once and his page shows "Birch NDA" as
  deleted, exactly as it would if Priya's delete had already finished. He loses the unsaved edit (he
  was about to lose it anyway in the gone-for-good case, and the book already accepts that). If Priya
  then presses Undo, the document comes back exactly as it was before her delete, with no trace of
  Ravi's attempted edit and no silent change for her or anyone else to notice.
- **Option 2 (keep today).** Ravi's Save appears to succeed: the message, the new value and the moved
  Last updated all show on his screen. If Priya presses Undo, the document reappears with Ravi's edit
  already applied — a change neither Priya nor any other viewer chose or saw happen, landing inside
  what the book calls a clean "puts the document back exactly as it was"
  (`legal-repository-document.delete.r.the-row-goes-and-undo-shows`). If Priya does not press Undo,
  the document and Ravi's edit are both erased together once the hold becomes final, so the edit is
  lost either way — the only difference from option 1 is that, for the length of the hold, Ravi's
  screen and any read of the row briefly show a value that is about to be undone or erased.

### 7. Data shape and undo
Neither option adds, removes or reshapes any stored field. Option 1 only reads
`properties.deleteHeldAt`, a field the Delete automation already writes today; it adds no new column,
flag or history row. Option 2 changes nothing in the automations at all. So this choice, by itself,
changes no stored shape and is fully reversible: deploying the other automation version back would
restore the other behaviour with no data left over from the choice itself. The one-way reasons below
are not about a data move; they are that the choice decides who may still write to a document inside
another person's Undo window, and that it changes what a person already mid-edit gets, which the book
reserves for the person to decide (door tests, below).

### 8. Law and privacy
n/a: no personal data is newly read, written, kept or exposed by either option. GDPR erasure (Art.
17) and the marketing-objection rule (Art. 21(3)) do not apply: nothing here changes what is erased,
when, or any opt-out. No message is sent to anyone under either option, so CAN-SPAM, Gmail's and
Yahoo's bulk-sender rules and RFC 8058 do not apply either.

### 9. Pick and why
This is a one-way door (door tests below: "people part way" and "permissions" are both `yes`), so I
do not pick. I recommend option 1, add the check, because:
- it makes the race behave exactly like the case the PM already decided (a save on a gone document is
  refused and the page shows it as deleted), instead of one case being refused and the other, a few
  milliseconds earlier in the same delete, silently succeeding;
- it needs no new stored field, only a read of one the Delete automation already writes;
- it keeps Undo's own promise, "puts the document back exactly as it was"
  (`legal-repository-document.delete.r.the-row-goes-and-undo-shows`), literal: nothing lands on the
  document between the hold and the Undo.
Pre-mortem: it is 3 months later and this failed. Why? Most likely, the deciding person picks option
1 but Priya's Undo now also needs to say a field was being edited when she deleted it, so Ravi is not
surprised his edit vanished with no message of its own — that is a screen-text task for S5, not a
reason to change the recommendation. The other likely failure: a tester cannot reproduce the window
because the two automations run too far apart to overlap in a seeded test, so the proof (below) must
force the hold to still be live when the save's write step runs, not rely on real-clock timing.

### 10. Proof that it works
This is not the same case as `legal-repository-field.edit.x.deleted-while-editing`: there, the hold
lands before the Update automation's own read step (`n_doc`), so today's existing check at the top of
`n_plan` ("if (!d.id || num(d.deleteHeldAt) != null) return out(deleted: true, ...)") already catches
it, with no fix needed — a proof that waits for the "Birch NDA deleted." message to be showing before
Save is pressed would pass today, fix or no fix, and would prove nothing about this guard.
Given the Update automation for "Birch NDA" has already run its read step (`n_doc`, so its own
snapshot of the document does not yet show a delete-hold), and has not yet run its write step
(`n_docW`), and in that window another Legal user's Delete automation completes its hold-write,
setting `properties.deleteHeldAt` and `properties.deleteHoldId` on the same document row and showing
"Birch NDA deleted." with Undo,
When the Update automation's write step (`n_docW`) then runs with the custom field's new value,
Then the write is refused, nothing is written to the document row, and the first user's page shows
the "Birch NDA" as deleted, the same message and state as `legal-repository-field.edit.x.deleted-while-editing`
— and the seeded test must hold the Delete automation's hold-write until after the Update automation's
read step has already run (for example by pausing the Update automation between its read and write
steps), not rely on real-clock sequencing of the two user actions, or it will pass with no fix built.
