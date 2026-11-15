---
id: dec.2026-11-15.repository-delete-retries-until-done
kind: decision
title: A delete that stops part way is retried until the document, its fields, its import and its file are all gone
status: agreed
skill_version: git:3c1df3f5 files:a85c1012
---

# A delete that stops part way is retried until the document, its fields, its import and its file are all gone

## 1. Question
From slice.legal-repository-document-delete (`q.legal-repository-document-delete-stops-part-way`
on `legal-repository-document.delete.r.a-delete-that-stops-part-way`): a sent delete removes four
things - the document, its custom fields, its import and its stored file. If one of those steps
fails or never answers, what is left?

## 2. Choice

```decision
id: dec.2026-11-15.repository-delete-retries-until-done
slice: slice.legal-repository-document-delete
question: A sent delete removes four things - the document, its custom fields, its import and its stored file. If one of those steps fails or never answers, what is left?
options: [the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere; the document comes back on the list with a message that it could not be deleted; what was deleted stays deleted and the rest is left]
chosen: the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere
reason: the person was told the document is gone for everyone once the undo message disappears (pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"), and a partial delete that stops forever would leave personal and business data - a stored file or an import row - with no document left to find it by; the book's own drafted rule for this case already says exactly this (retry until gone, read as deleted meanwhile), so picking it only moves the rule from unknown to decided
date: 2026-11-15
answers: [q.legal-repository-document-delete-stops-part-way]
cases: [hp.delete-stops-part-way-open-door]
changes: []
keeps_today: the rule's own drafted target text (status: unknown) already reads "retry the rest until it is all gone, and, while it cannot, keep the document off every list and refuse every read of it as deleted" - the same words as the chosen option; this decision settles which option is picked, it does not reword the rule, so nothing in chg.md changes
reference: pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"
reference_option: the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere
may_change_if: the PM asks for a different partial-failure message than "reads as deleted everywhere", or the automation needs a maximum retry count added later
```

## 3. Why

### 1. Restate the case
Ana's delete of "Acme MSA" is sent; the document row and its custom fields go, and the file store
does not answer (or the reverse order, with the file and import gone but the document row not).
Case: `hp.delete-stops-part-way-open-door`; example:
`legal-repository-document.delete.x.the-file-store-times-out`.

### 2. Who is hurt, and how many
Every Legal user who searches the list, the switcher or opens a document link for the one document
whose delete is mid-retry (1 document at a time per failed run; unknown: count on the tenant how
often the file store or the import delete times out). While it is retrying, nobody can find, list
or download it, matching the main delete rule's own promise that nothing of a deleted document is
left to open, find, list or download.

### 3. What the reference product does
There is no reference product for the Repository; the PM team is the reference
(`dec.2026-10-27.pm-is-the-reference`). The PM's request does not name this exact case (a step of
the four-part delete failing), but it does settle the end state the person expects:
`pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"`
and `pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message
disappears? Yes"`. Both answers describe a delete that finishes, not one that can stall half-done;
`searched: [stops part way, retry, partial delete, could not be deleted]` in
`pm:request-2026-11-12-repository.md` and `pm:answers.md` found nothing more specific.

### 4. What our code does today
`ours: no-code-yet`, and the delete automation itself has no retry step today. Its erase chain
runs its stored-file delete with `fallbackMode: CONTINUE`
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "fallbackMode": "CONTINUE"`,
node `n_fdel`, "Its stored file") but its import delete and document delete both run with
`fallbackMode: STOP`
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "fallbackMode": "STOP"`, nodes
`n_idel` "The import it came from" and `n_ddel` "The document, with its custom fields"): if either
fails, the run simply stops, with no node anywhere in the file that re-schedules it. The automation
does already mark the document off every list before it starts deleting
(node `n_mark`, "Off every list while it goes"), so the "reads as deleted everywhere" half of the
chosen option is already built; only the retry-on-failure half is not.

### 5. Options
1. Retried until all four are gone, reading as deleted everywhere meanwhile - the safest for the
   person, who already believes it is gone, and for anyone it might expose data to.
2. Comes back on the list with an error message - tells the truth fastest, but contradicts the
   promise already made ("<name> deleted."), and leaves the four-part cleanup for someone to retry
   by hand with a second delete.
3. What was deleted stays deleted and the rest is left - the document can vanish while its file or
   import row survives with nothing to find it by, exactly the gap the book's own reasoning (next
   to the question) warns against.

### 6. Cost to people part way through
None: a delete that stops part way is a system retry on one document. No touched action in this
slice sits on a thing people are already inside (cases.md section 4, "no touched action is on a
thing that people part way through reach").

### 7. Data shape and undo
Nothing new is stored. The retry reuses the hold state the delete automation already writes when
Delete is first pressed, and the "reads as deleted everywhere" half reuses the existing
off-every-list marking (`n_mark`) that already runs before the four-part cleanup starts. The three
options differ only in what runs after a step fails, not in what is stored; a later release can
still change the retry's own limits (for example a maximum attempt count) with no stored-data cost.

### 8. Law and privacy
GDPR Art. 17 expects an erase, once decided, to actually happen; leaving a stored file or an import
row behind with the document gone (option 3) is the shape of gap the article does not allow to
stand indefinitely. This decision does not newly decide that the document is erased - that door
was already closed [door hidden] by `dec.2026-11-12.a-deleted-document-is-gone-for-good` - it only
guards the already-decided erase against stopping forever, which is why the chosen option is the
more privacy-safe of the three, not a new privacy rule of its own. n/a beyond that: nothing is
sent, and no new personal field is added.

### 9. Pick and why
Picked: option 1, retry until all four are gone, read as deleted everywhere meanwhile - the
reference's own option, and the one the book's own rule for this case already drafted word for
word. Pre-mortem: three months from now, the file store has an outage during a batch of deletes;
twenty documents sit mid-retry for an hour, and because they read as deleted everywhere, nobody
can download or search them, and a lawyer assumes they are gone when they are only retrying. The
guard is that "reads as deleted everywhere" during a retry is what the main delete rule already
promises for a finished delete too (nothing to open, find, list or download), so the retry window
looks the same as a normal delete, not a new, confusing third state; a monitoring alert on a stuck
retry is a build task for this rule, not a reason to change the pick.

### 10. Proof that it works
Given Ana's delete of "Acme MSA" is sent, and the document row and its custom fields go while the
file store does not answer
When Raj searches the list and the switcher for "Acme MSA" a minute later
Then no list and no switcher shows it, and the stored file is deleted on a later retry with
nothing for a person to do
