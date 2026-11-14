---
slice: slice.legal-comment-lb-523-requester-view
kind: questions
made_by: make-decisions
date: 2026-11-06
---

# Questions for the person: slice.legal-comment-lb-523-requester-view

Two questions, both one-way doors (privacy and permissions), for Apoorva Ankit. While nobody answers, nothing changes: an assignee who is not mentioned still sees nothing, and a doc-comment tag off the deal team still reaches nobody until legal adds them to the deal team by hand.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-comment-a-non-legal-assignee-may-reply | legal-comment.k.assignee-reads-and-replies | assigning a Non-Legal person also @mentions them, so the mention stays the one grant of sight | no, an assignment is a label, and legal must also @mention the person by hand |
| 1 | q.legal-comment-a-doc-comment-tag-outside-the-deal-team | legal-comment.k.tag-outside-the-deal-team | yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team | leave it as it is, and legal adds them to the deal team by hand |

## q.legal-comment-a-non-legal-assignee-may-reply

```question
id: q.legal-comment-a-non-legal-assignee-may-reply
slice: slice.legal-comment-lb-523-requester-view
cases: [legal-comment.k.assignee-reads-and-replies, hp.assignee-not-reached]
ask: On LB-523 you said a Non-Legal person who is tagged or assigned cannot respond to a comment. A tagged (mentioned) person may already read and reply. A thread can also be assigned to a Non-Legal person without naming them, and today they cannot see it at all, because on 2026-11-01 you ruled that a Non-Legal reader sees only what they are tagged in (pm:answers.md:185 and :186), so a mention is the one grant of sight. How should an assignment reach them? Note: resolving a thread clears its assignee (pm:answers.md:173), and an assignee off the deal team cannot open the request at all.
options: [assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved; the assignee field itself grants sight and reply but not resolve or reopen, widening the 2026-11-01 rule, and the thread leaves their view when legal resolves or reassigns it; no, an assignment is a label, and legal must also @mention the person by hand]
recommended: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved
default_if_no_answer: no, an assignment is a label, and legal must also @mention the person by hand
reference: pm:request-2026-11-07-lb-523-requester-view.md "when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment"
reference_option: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved
door: one-way
door_tests:
- stored data: no, `assignee` is already stored on every thread
- people part way: yes, threads already assigned to a Non-Legal person would start to reach them
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a person outside legal would read a comment nobody named them in
- permissions: yes, it widens who may read and reply to a thread
blocks: [legal-comment.k.assignee-reads-and-replies]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign (dec.2026-11-06.a-non-legal-assignee-is-tagged)
```

### 1. Restate the case
Legal assigns a doc-comment thread to a Non-Legal person (a requester or stakeholder) without @mentioning them. Today that person never sees the thread, so they cannot answer what was handed to them.

### 2. Who is hurt, and how many
Every Non-Legal person a thread is assigned to without a mention. Since Change Comment v15 a mention no longer sets the assignee, so this is any assignment made through the Assigned to control or a reply's assignTo.

### 3. What the reference product does
There is no reference product (pm-is-the-reference). The PM's own answers set the frame. On 2026-11-01 she ruled that a Non-Legal reader sees only what they are tagged in (pm:answers.md "all the items they are tagged in on the request as well as comments in the doc", and pm:answers.md:186), which the decided rule legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags turns into "A mention stays the one mechanism that grants a Non-Legal person sight of a comment". She also ruled that the assignee field is the task, and resolving a thread clears it (pm:answers.md:173). Her LB-523 words report that an assigned person "is not yet able to respond"; they do not say whether the assignment itself should grant sight.

### 4. What our code does today
`Legal Intake | List Comments (gated)` v4 sends someone outside legal only threads whose `mentions` hold their id (node `n_9x041`). `Legal Intake | Change Comment` v16 refuses their reply unless the thread names them or is theirs: be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json "you can reply only to a comment that mentions you". Since v15 an assignment no longer adds a mention. The gated read admits only legal, the submitter and the deal team (node `n_qb0zj`, `allowed`), so an assignee off the deal team gets "Request not found". The app's `mayReply` tests the mention and the author only. The Word download already ruled the same way for a request's assignee (q.legal-document-download-assignee-reads-all, answered no on 2026-11-01).

### 5. Options
1. Assigning a Non-Legal person also @mentions them (recommended). The mention stays the one grant of sight, so the decided rule is kept, and the thread stays in their view after legal resolves or reassigns it, as any tag does. An assignee off the deal team follows q.legal-comment-a-doc-comment-tag-outside-the-deal-team: legal is asked to add them to the deal team first, and if legal declines, the assignment is not saved, so no thread shows a Non-Legal assignee who can never see it. The same holds whoever sets the assignee: legal's Assigned to control, a reply's assignTo, or a Non-Legal person assigning their own comment.
2. The assignee field grants sight and reply, not resolve or reopen. This widens the 2026-11-01 rule, and because resolve clears the assignee, the thread leaves their view the moment legal resolves or reassigns it, even mid-reply. An assignee off the deal team still cannot open the request: the gated read stays as it is under every option.
3. No: an assignment is a label; legal must @mention the person by hand.

### 6. Cost to people part way through
Option 1: threads assigned before the change carry no mention, so they stay unseen until legal re-assigns or tags the person; nothing anyone sees goes away. Option 2: threads already assigned to a Non-Legal person start to show the day the server change ships, and each one disappears from that person's view when it is resolved or reassigned. Option 3: nothing changes.

### 7. Data shape and undo
No stored shape changes: `assignee` and `mentions` are already on every thread. Option 1 writes a mention row at assign time; undoing the code leaves those mentions in place, as any tag. Under option 2 anyone who read a thread meanwhile has read it.

### 8. Law and privacy
Duty checked: GDPR purpose limitation and need-to-know access to personal data in a comment. Option 1 keeps one, visible grant (the tag is shown on the thread, so everyone sees who was let in). Option 2 adds a second, quieter grant that the 2026-11-01 rule does not name. Option 3 widens nothing.

### 9. Pick and why
Recommended option 1: legal assigning a thread is asking the person to act, they cannot act on what they cannot see, and turning the assignment into a tag fixes LB-523 without widening the decided privacy rule or making threads vanish on resolve. The default while unanswered is option 3, which changes nothing.

### 10. Proof that it works
Given a thread on v2 of a document that names nobody outside legal, and Mei, a Non-Legal deal-team member, and Raj, a Non-Legal person off the deal team
When Ana in legal assigns the thread to Mei, and Mei opens her requester view, and then Ana resolves it
Then with option 1 the thread names Mei, she sees it under Messages, may reply with no Resolve or Reopen, and still sees it after the resolve; with option 2 she sees it until the resolve and then does not; with option 3 she never sees it
And when Mei, Non-Legal, assigns her own comment to Ana through a reply's assignTo, with option 1 the comment names Ana, the same as legal's control
And when Ana assigns the thread to Raj, with option 1 Ana is asked to add Raj to the deal team first; if she declines, no mention of Raj and no assignee Raj is stored, and the thread still shows its old assignee; under every option Raj never opens the request while off the deal team

## q.legal-comment-a-doc-comment-tag-outside-the-deal-team

```question
id: q.legal-comment-a-doc-comment-tag-outside-the-deal-team
slice: slice.legal-comment-lb-523-requester-view
cases: [legal-comment.k.tag-outside-the-deal-team, hp.tag-off-the-deal-team]
ask: On LB-523 you said a tagged Non-Legal person cannot respond. One reason is that legal can @mention anyone in a document comment, but only legal, the person who asked and the deal team can open the request at all, so someone tagged while off the deal team gets "Request not found". A note on the request already asks legal to add such a person to the deal team before the tag lands (your answer of 2026-11-01). Should a document comment work the same way?
options: [yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team; a tag in a document comment lets that person open the request and see that one comment, without joining the deal team; leave it as it is, and legal adds them to the deal team by hand]
recommended: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team
default_if_no_answer: leave it as it is, and legal adds them to the deal team by hand
reference: pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team"
reference_option: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team
door: one-way
door_tests:
- stored data: no, the deal team and mentions are already stored
- people part way: yes, people already tagged off the deal team stay unable to open the request until added
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the middle option lets someone off the deal team open the request
- permissions: yes, it decides who may open a request
blocks: [legal-comment.k.tag-outside-the-deal-team]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team (dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them)
```

### 1. Restate the case
Legal @mentions someone in a document comment who is not the person who asked and not on the deal team. That person opens the requester view and is told the request is not found.

### 2. Who is hurt, and how many
Anyone legal tags in a doc comment while they are off the deal team. The note box already stops this (LB-430); the comment composer does not.

### 3. What the reference product does
No reference product. The PM answered the same case for notes on 2026-11-01 (pm:answers.md:187): legal gets an alert to add the person to the deal team, then the tag lands; a Non-Legal writer cannot tag someone off the deal team.

### 4. What our code does today
`mentionGate` runs only for the request page's note box: fe:clavia/intake/RequestPage.tsx "const gate = mentionGate(named, r, { legal: legalView })". The gated reads let in only legal, the submitter and the deal team (`allowed`, node `n_qb0zj`), so the tag is stored and reaches nobody.

### 5. Options
As a note (ask legal to add them first); a comment tag grants sight of the request and that one comment; leave it, legal adds them by hand.

### 6. Cost to people part way through
Comments already holding such a tag keep reaching nobody under the first and third options until legal adds the person.

### 7. Data shape and undo
No stored shape changes. The first option is a screen gate and is undone by removing it.

### 8. Law and privacy
Duty checked: GDPR purpose limitation and need-to-know access to the request's personal data. The second option lets a person off the deal team open a request, which widens who reads it. The first keeps the deal team as the one door.

### 9. Pick and why
Recommended: as a note, because the PM already chose it for notes and one rule for every tag is simpler to explain. The default leaves today's behaviour.

### 10. Proof that it works
Given Ana in legal writes a doc comment that tags Raj, who is not on the deal team, and Mei, a Non-Legal deal-team member, replies to a thread on the same request
When Ana sends her comment, and Mei writes a reply that tags Raj
Then Ana is asked to add Raj to the deal team first; if she adds him, the tag is stored and Raj sees the comment under Messages and may reply; if she declines, no mention of Raj is stored on the comment and Raj sees nothing
And Mei's reply is refused with the reason that she cannot tag someone off the deal team, and no mention of Raj is stored
