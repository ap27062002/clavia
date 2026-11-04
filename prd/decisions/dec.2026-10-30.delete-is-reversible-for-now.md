---
id: dec.2026-10-30.delete-is-reversible-for-now
kind: decision
title: Delete hides a request and can be undone, overriding the hard delete until the PM rules again
status: agreed
---

# Delete hides a request and can be undone, overriding the hard delete until the PM rules again

> **Replaced on 2026-11-03. The PM ruled again: both deletes are permanent.** Naman Kumar answered
> q.legal-document-delete-and-request-delete-alike on 2026-11-03, `pm:answers.md "no, they must not differ: Both permanent"`,
> and q.obj-lb-request-delete-who-may still stands, `pm:answers.md "a legal admin only, and nobody else sees Delete at all"`.
> So [dec.2026-10-28.delete-is-a-hard-delete](dec.2026-10-28.delete-is-a-hard-delete.md) holds again, and the page that
> records the newer answer is [dec.2026-11-03.a-document-delete-is-permanent-and-legal-only](dec.2026-11-03.a-document-delete-is-permanent-and-legal-only.md).
> Since 2026-11-04 (LB-336) both request Delete controls call `Legal Intake | Delete Request` again, for a legal admin
> only, with no Undo, and nothing in the app sets the `removed` flag on a request. What follows is kept as the record
> of why the screens were reversible between 2026-10-30 and 2026-11-04.

## 1. Question
dec.2026-10-28.delete-is-a-hard-delete settles that Delete takes a request, its thread, its documents and their versions away for good. That was built and shipped. Having seen it, the engineer directing the work asked for the reversible delete instead. Which one does the control call?

## 2. Choice

```decision
id: dec.2026-10-30.delete-is-reversible-for-now
question: Does the screen's Delete remove a request for good, or hide it with an undo?
options: [hide it with an undo, using the removed flag that already exists, and keep the permanent delete built but unreachable; keep the permanent delete as dec.2026-10-28.delete-is-a-hard-delete settles; keep the permanent delete and make it harder to press by mistake, by asking for the request number to be typed; offer both, the reversible one on the screen and the permanent one behind an admin-only control]
chosen: hide it with an undo, using the removed flag that already exists, and keep the permanent delete built but unreachable
reason: Vinay Khatri asked for it on 2026-10-30 after seeing the permanent delete land. Two things said in its favour and are recorded here so the PM can weigh them: the hard delete is NOT atomic and cannot be made so (q.legal-request-delete-is-not-atomic), so a failure part way leaves a request half destroyed with no way back; and the document delete shipped the same day IS reversible (legal-document, op restore), so the app had two deletes behaving differently with nothing on screen to say which was which. Against it, and not resolved: duty.intake-keep-request says Delete is the only thing that ever removes a request, so under this decision nothing ever leaves the store.
door: two-way
decided_by: Vinay Khatri
date: 2026-10-30
answers: []
changes: []
may_change_if: the PM, Apoorva Ankit, rules again — this overrides her decision of 2026-10-28 and her confirmation of 2026-10-29, and it is hers to restore
```

## 3. Why
**This decision overrides a PM decision, and the override is the point of writing it down.**

dec.2026-10-28.delete-is-a-hard-delete was decided by Apoorva Ankit, with `door: one-way`. q.obj-lb-request-delete-code-soft-deletes put exactly this choice to her a day later, when the code was found to soft-delete, and she answered that the decision stood and the code was the gap — in her words, "the Undo goes and the soft-delete flag is not what Delete means". That gap was then closed: `Legal Intake | Delete Request` was built and the screens called it.

This decision does not say she was wrong. It says the engineer directing the work asked for the reversible behaviour after seeing the permanent one, and that it ships that way until she rules again. `decided_by` names him and not her for that reason.

**Nothing has been destroyed to make this possible, and nothing needs rebuilding to undo it.** `Legal Intake | Delete Request` stays deployed and the `useDeleteRequest` wrapper stays in the app, called by no screen. Restoring the hard delete is repointing two call sites and rewording two dialogs. That is deliberate: a decision taken against a standing PM ruling should be the cheapest one in the codebase to reverse.

**What this leaves unresolved.** duty.intake-keep-request says a request and its thread are kept for ever and that Delete is the only thing that ever removes one. Under this decision nothing is ever removed at all, so the duty's "only erasure there is" now erases nothing, and any retention obligation that requires real deletion is unmet. dec.2026-10-28's own `may_change_if` anticipated the opposite problem — a retention rule a hard delete would breach — and this is its mirror image. Both belong in front of the PM together.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md), which is why this page exists rather than a quiet change to the code.
