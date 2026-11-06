---
nebula: 3
slug: "legal-intake-lb-523-reply-and-assign-reach"
name: "Who can answer: legal's messages, tags in replies, and assignees (Legal Intake | Add Note, Change Comment, LB-523)"
summary: "Add Note v7 lets the person who asked answer legal's message to them line by line; Change Comment v18 (deployed v13) turns legal's tag in a reply into a mention and @mentions a Non-Legal assignee."
entities: [{"kind":"automation","name":"Legal Intake | Add Note"},{"kind":"automation","name":"Legal Intake | Change Comment"}]
planIds: []
updatedAt: "2026-11-07T00:00:00.000Z"
---

# Who can answer: legal's messages, tags in replies, and assignees (LB-523)

Exports:
- `Legal Intake | Add Note` (`6add009a4c0e205463f23018`), draft and deployed v7:
  `backend/entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json`.
- `Legal Intake | Change Comment` (`6add009cf14ba609d4f88640`), draft v18, deployed v13 on orbit on 2026-11-07:
  `backend/entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json`.

Both are already linked to the Legal Brain solution.

## Why

LB-523, part 3 (Apoorva Ankit): a Non-Legal person who is tagged or assigned cannot respond. Run with real ids on
2026-11-06, the backend refused or never reached them in four cases:

1. **Legal's message to the person who asked** (Message the requester) names nobody, because `mentions` is empty.
   - Add Note refused a reply to that line: "You can reply only to a line that names you".
   - The requester view's "Your answer" box shows only while the request is Waiting on the requester. That happens only
     when legal's text has a "?" and the sender is the assignee or a legal admin.
   - Seen on RQ-2013: "hi" and "@hk2 how are you" could not be answered.
2. **An @ typed in a reply to a comment** stayed text. Change Comment's `reply` op ignored `mentions`, so the thread
   never reached the person, and their reply was refused ("you can reply only to a comment that mentions you").
3. **A thread handed to a Non-Legal person** without a tag never reached them.
4. **A tagged person outside the submitter and the deal team** cannot open the request at all
   (`Get Request (gated)`).

Apoorva Ankit answered Harshal Baban Kotti's two questions on LB-523 with yes:
- assigning a thread to a Non-Legal person also tags them;
- a doc-comment tag outside the deal team asks legal to add them first, as notes do.

## What changed

### Add Note v7, `n_plan` (case 1)

- **The person who asked may now answer.** A `replyTo` is also accepted when the line is a `reply` with
  `internal: false` and no `replyTo` of its own, the caller is the request's submitter, and the caller did not write the line.
- **`request` is now a parameter**, taken from `n_uwoep`.
- **The answer keeps the line's visibility** (`internal: false`), as any reply to a line does. It moves no status.
- **Who is still refused:** a stakeholder, the line's own author, and anyone else the line does not name.
- **Existing lines are covered** too, RQ-2013's included.

### Change Comment v18, cases 2 and 3

- **New steps before `n_4c3oo`:**
  - `n_asgIf` checks whether the call hands the thread to someone (`assignTo.userId` set).
  - Only then, `n_asgR` reads that person's app roles. It continues on failure, and a failed read counts as not legal.
- **`n_3mpky`, `reply`:**
  - the mentions legal sends with a reply join the thread's `mentions`, de-duplicated as on `edit` (LB-434);
  - a Non-Legal person's reply still cannot tag anyone;
  - a reply's `assignTo` naming a Non-Legal person also adds them.
- **`n_3mpky`, `assign`:** a Non-Legal assignee who is not yet mentioned is added. A legal assignee is not, and nor is
  someone already mentioned.
- **`n_1cx1v`, a new thread:** a Non-Legal `assignTo` joins the thread's mentions.

## Proof (orbit)

**Each changed step run on its own with real ids.**

Add Note, 5 cases:
- RQ-2013's submitter answering legal's message: allowed.
- A stakeholder, and the line's author: refused.
- A reply to a note naming them, and a plain answer: allowed, as before.

Change Comment, 13 cases, checked on the whole update list:
- legal's tag in a reply: written;
- a Non-Legal person's tag in a reply: not written;
- reply-assign and assign to a Non-Legal person: tagged;
- assign to legal, to someone already tagged, and unassign: no mention, and no field written twice;
- a new thread assigned to a Non-Legal person: tagged.

**Deployed, as legal, on test request RQ-2019** (test thread `e_6aee1c8adb79c46320bb7f46`):
1. A new thread assigned to LB Non-Legal Tester: tagged.
2. A reply tagging hk3: tagged.
3. A plain reply: fine.
4. Handing the thread to legal, to someone already tagged, or to nobody: fine.

Add Note deployed: legal answering a message line they are not the submitter of was refused, and so was a reply to
one's own message.

**A fault fixed on the way.** The first Change Comment deploy (draft v17, deployed v12) had an `else` that joined the new
`if`. Handing a thread to legal, or to someone already tagged, then set and unset `assignee` in one write, and Mongo
refused it (ConflictingUpdateOperators), so nothing was written. Fixed in v18 within about 15 minutes.

## Owed

**In the app** (`app/src`, the UI team):
- **Case 1:** a Reply on legal's message lines for the person who asked, in `RequesterPortal.tsx`, where today only
  `namesUser` decides.
- **Case 2:** the comment reply composer should send `mentions` with `op: "reply"`, in `CommentsPane.tsx`. Its hint
  today says "A reply stores no mention".
- **Case 4:** the "Add to the deal team?" step for comments, as notes already do.

**In the book:**
- record Apoorva Ankit's two answers;
- the rules for cases 1 and 2.
