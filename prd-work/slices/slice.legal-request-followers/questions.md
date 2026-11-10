---
slice: slice.legal-request-followers
kind: questions
made_by: make-decisions
date: 2026-11-11
skill_version: git:none files:e3b0c442
---

# Questions for the person: slice.legal-request-followers

Two one-way doors. One is already answered in the book (the names the activity history keeps for ever); one is open for the PM: what happens to the follower lists already stored on old requests. While nobody answers, the PR's way stands: the column and its old values are kept and nothing writes them.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-old-followers-kept | legal-activity.legal-intake-update-field.k.old-followers-kept, legal-request.f.followers | keep the column and its old values as they are and write nothing, as PR 291 builds | keep the column and its old values as they are and write nothing, as PR 291 builds |
| 1 | q.obj-lb-request-embedded-people-kept-for-ever | legal-activity.legal-intake-update-field~legal-activity.history.thread, legal-activity.legal-intake-update-field~legal-request.history.activity, legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-request.history.activity | answered: the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened | the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened |

## q.legal-request-old-followers-kept

```question
id: q.legal-request-old-followers-kept
slice: slice.legal-request-followers
cases: [legal-activity.legal-intake-update-field.k.old-followers-kept, hp.old-follower-values-kept]
ask: Requests written before LB-90 still hold, in their stored followers column, the platform user keys of the people who pressed the old Follow button. After LB-337 nothing writes that column and the app reads it nowhere; only Legal Intake | List Requests v0, which nothing in the app calls, still filters its following view on it. So those keys stay on the request for ever and nobody can take a person off it, except by deleting the whole request. The people on them were never moved to the deal team. What should happen to the old follower values?
options: [keep the column and its old values as they are and write nothing, as PR 291 builds; move each old follower onto the request's deal team, then clear the column; clear the column on every request without moving anybody; drop the column from the record]
recommended: keep the column and its old values as they are and write nothing, as PR 291 builds
default_if_no_answer: keep the column and its old values as they are and write nothing, as PR 291 builds
reference: silent: this app copies no product (product-book.json reference_docs is null), so no reference says what happens to a retired list
searched: [retired list, old followers, follower column, erase a follower]
read:
- pm:answers.md
- pm:questions.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-02-intake-column-sort.md
- pm:request-2026-11-03-lb-291-deleted-user.md
- pm:request-2026-11-03-lb-423-comment-tags.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, three of the four options rewrite or drop a stored column on every request
- people part way: yes, people who followed before LB-90 would be put on a deal team, or lose their stored follow, by the move or clear options
- deletes data: yes, the clear and drop options erase stored values for good
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, the values are platform user keys, marked personal, and the keep option leaves them with no way to erase one person
- permissions: no, who may change a request is unchanged
blocks: [legal-activity.legal-intake-update-field.k.old-followers-kept, legal-request.f.followers]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
PR 291 takes the last write path of the `followers` column out of Update Field. The column stays, so lists written before LB-90 stay on old requests and can no longer be changed.

### 2. Who is hurt, and how many
Only people who pressed the old Follow button before LB-90 (PR #120). Their keys sit on those requests; nothing in the app shows or reads them (t.02, t.06). The count of such requests on the tenant was not read.

### 3. What the reference product does
Silent: the PM is the reference and this app copies no product.

### 4. What our code does today
Update Field v12 refuses `followers` (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'"). Create Request and Update Draft start every new request with an empty list (be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "followers: [], linkedTo: []"). Nothing else writes legal-request.f.followers.

### 5. Options
Keep (as the PR builds); move to the deal team then clear; clear only; drop the column.

### 6. Cost to people part way through
Keep changes nothing for anyone in the app. A caller of List Requests v0 `view: following` keeps seeing the old lists, never the deal team (hp.list-requests-following-frozen, out of slice). Move would put old followers on deal teams they never joined, so they would show in Following and in the Deal Team tab. Clear and drop take their old follow away, which nothing shows today.

### 7. Data shape and undo
Keep changes no shape and needs no undo. Clear and drop cannot be undone once run. Move writes new deal-team entries that would each need to be taken off by hand.

### 8. Law and privacy
GDPR right to erasure (Article 17) and data minimisation (Article 5): the keys are personal (legal-request.f.followers is marked personal). Keeping them adds no new gap: legal-request.keep.for-ever already says a request is kept for ever and no operation takes a person out of it (dec.2026-10-29.kept-for-ever-and-only-free-text-masked); this column is one more copy under that rule.

### 9. Pick and why
Recommended: keep, as PR 291 builds. It is the only option that deletes nothing and moves nobody, so it can be changed later. A one-way door, so the PM decides.

### 10. Proof that it works
Given a QA request whose stored followers list holds Priya's key, set by a direct record write (nothing in the app writes the list any more)
When a caller sends `field: followers` with Priya and Tom to the Update Field version live on the tenant
Then the run refuses it with "field followers cannot be changed here", and read back the stored followers list still holds Priya alone

## q.obj-lb-request-embedded-people-kept-for-ever

```question
id: q.obj-lb-request-embedded-people-kept-for-ever
slice: slice.legal-request-followers
cases: [legal-activity.legal-intake-update-field~legal-activity.history.thread, legal-activity.legal-intake-update-field~legal-request.history.activity, legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-request.history.activity]
ask: Each activity line copies who acted, a person's key and name, and a request carries the people it names. Are those copies kept for ever?
options: [the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened; the decision is reopened, so a name and an email copied onto a row are masked at completion like free text; the decision stands for the name and is narrowed for the address]
recommended: the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened
default_if_no_answer: the keeping decision stands as it is and the wider exposure is accepted knowingly, recorded in plain words on the rows a reader meets rather than softened
reference: silent: this app copies no product (product-book.json reference_docs is null)
searched: [history name, activity who, kept for ever]
read:
- pm:answers.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-02-intake-column-sort.md
- pm:request-2026-11-03-lb-291-deleted-user.md
- pm:request-2026-11-03-lb-423-comment-tags.md
reference_option: none
door: one-way
door_tests:
- stored data: no, this slice changes no history shape
- people part way: no, nobody is inside a run here
- deletes data: no, this slice erases nothing
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, a name copied into history is personal data
- permissions: no, who may change a request is unchanged
blocks: [legal-activity.legal-intake-update-field~legal-activity.history.thread, legal-activity.legal-intake-update-field~legal-request.history.activity, legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-request.history.activity]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: the keeping decision stands as it is, and the wider exposure is accepted knowingly (dec.2026-10-29.kept-for-ever-and-only-free-text-masked, pm:answers.md "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened"); nothing is masked (dec.2026-10-29.nothing-is-masked-access-is-the-protection)
```

### 1. Restate the case
The history rows this slice touches copy who acted. The book already asked and the PM answered; this slice changes none of it.

### 2. Who is hurt, and how many
Nobody new: a refused followers call writes no line, so no name is copied by this change.

### 3. What the reference product does
Silent: the PM is the reference.

### 4. What our code does today
Each line copies the actor's key and name (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who: [userId: userId, name: userName]"), as legal-activity.history.thread says.

### 5. Options
As in the book's question on obj-lb-request.

### 6. Cost to people part way through
No person is part way through anything here: the history rows are written once per change and this slice changes none of them.

### 7. Data shape and undo
No stored shape changes and nothing needs an undo: each activity line keeps the same who, ev, what and at.

### 8. Law and privacy
GDPR right to erasure (Article 17): settled by dec.2026-10-29.kept-for-ever-and-only-free-text-masked; legal-request.keep.for-ever says nothing takes a name out.

### 9. Pick and why
Answered by the PM; this slice follows it and builds no erasure.

### 10. Proof that it works
Given a QA request with lines written by Ana
When a caller sends `field: followers`
Then no new line is written, and Ana's earlier lines still show her name
