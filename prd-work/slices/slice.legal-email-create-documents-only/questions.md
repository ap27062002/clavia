---
slice: slice.legal-email-create-documents-only
kind: questions
made_by: make-decisions
date: 2026-11-14
skill_version: git:a264ba28 files:829bc25f
---

# Questions for the person: slice.legal-email-create-documents-only

1 question. It blocks 1 row. Until it is answered, Create v4 stays as deployed: the app's own call is empty, and a direct caller's To, subject and message still reach the draft.

The slice's other two one-way rows (legal-email.create~legal-email.history.activity-line and
legal-email.create.k.no-request-ref-or-signature) name q.legal-email-the-modal-offers-a-summary and
q.legal-email-what-the-handed-off-body-carries. Harshal Kotti answered both on 2026-11-14, and his book decision
dec.2026-11-14.the-email-modal-picks-documents-only is their outcome, so they are not asked again.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-email-create-takes-only-attachments | legal-email.create.k.hand-sent-to-subject-message | Create drops any To, subject and message it is sent, so every draft holds only the attachments | wait |

## q.legal-email-create-takes-only-attachments

```question
id: q.legal-email-create-takes-only-attachments
slice: slice.legal-email-create-documents-only
cases: [legal-email.create.k.hand-sent-to-subject-message, hp.hand-sent-to-subject-message]
ask: The app now sends Legal Email | Create no To, an empty subject and an empty message. Create itself still puts any To, subject or message a caller sends into the draft (a direct call, or a page opened before the release that still sends the old subject and summary). Should Create drop them on the server, so every draft opens with only the attachments, or keep taking them?
options: [Create drops any To, subject and message it is sent, so every draft holds only the attachments; Create keeps taking them, and only the app's own call is empty]
recommended: Create drops any To, subject and message it is sent, so every draft holds only the attachments
default_if_no_answer: wait
reference: pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject"
reference_option: Create drops any To, subject and message it is sent, so every draft holds only the attachments
door: one-way
door_tests:
- stored data: no, the row keeps the same to, subject and message fields; only what Create writes into them changes
- people part way: no, a draft already made keeps what it holds
- deletes data: no, nothing stored is removed
- sends to real people: yes, it decides what a draft for people outside the app can carry before the person sends it
- money: no, nothing is charged
- law or privacy: no, the same assignee or legal admin makes the draft in the same mailbox
- permissions: no, the same people may call Create
blocks: [legal-email.create.k.hand-sent-to-subject-message]
who: the PM team (Harshal Kotti)
batch: 1
status: open
answer: none
```

### 1. Restate the case
The one-page modal sends Create an empty To, subject and message. Create v4 still copies whatever a caller sends into the Outlook draft and the legal-email row. Does the server hold the "only the attachments" rule too?

### 2. Who is hurt, and how many
Only a caller who skips the modal: a direct call by the assignee or a legal admin, or a page opened before the release (one per open tab at release time). In normal use, 0 drafts.

### 3. What the reference product does
The PM's answer: pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject". It names no exception for a direct call.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "subject: str(p.subject), message: str(p.message)": Create v4 stores and passes them through; legal-email.create.r.what-the-body-carries says the body is empty.

### 5. Options
Create drops any To, subject and message it is sent (the server holds the rule). Create keeps taking them (only the app's own call is empty; today).

### 6. Cost to people part way through
None: a draft already made keeps what it holds; a stale page's next draft would open with only the files.

### 7. Data shape and undo
No new field. Dropping the inputs is one change in Create's plan step, undone by deploying the earlier version. A draft already filled cannot be emptied after the fact.

### 8. Law and privacy
n/a: no new personal data; the draft stays in the same mailbox for the same person to send.

### 9. Pick and why
Recommended: Create drops them, so the rule holds whoever calls. Pre-mortem: someone later wants a drafted subject back for one caller; then the rule changes through the PM, not by a hidden input.

### 10. Proof that it works
Given RQ-1050 with the Mutual NDA at v3, and Roger its assignee
When a call to Legal Email | Create by Roger sends to [kim@acme.example], subject "Hello" and message "Hi" with the Mutual NDA v3
Then the draft and the legal-email row have no recipient, an empty subject and an empty body, with only the Mutual NDA v3 attached
