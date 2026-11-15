---
id: questions.legal-comment-word-tags-and-deal-team
kind: questions
slice: slice.legal-comment-word-tags-and-deal-team
status: draft
---

# Questions: slice.legal-comment-word-tags-and-deal-team

All are in the book, on part-4-requests/legal-comment/sync-comment.md, section 8:

1. q.legal-comment-word-tag-off-the-team-stored: keep or drop a Word tag of someone off the deal team.
2. q.legal-comment-word-tag-dismiss: what Dismiss does to the prompt and the mention.
3. q.legal-comment-word-tag-who-is-asked: all of legal, the assignee only, and tags of other lawyers.
4. q.legal-comment-word-tag-add-grants-the-request: adding makes them a stakeholder on the whole request.
5. q.legal-comment-word-tag-tell-the-person: in-app, email or Teams, and whether an email quotes the comment.
6. q.legal-comment-word-tag-before-word-people-proven: go live only after PR 605 is proven on the live workspace.
7. q.legal-comment-word-mention-drawn-as-written: draw "@Riya" as written in Word.

## PM answers, 2026-11-14 (Apoorva Ankit, in chat, relayed by Vinay Khatri; rows in prd-work/pm/answers.md)

| question | answer, verbatim | what it changes |
|---|---|---|
| q.legal-comment-word-tag-off-the-team-stored | "Do not drop tha tag ask the user to add them" | as built: the tag is kept (dec.2026-11-14.word-tag-off-the-team-is-kept) |
| q.legal-comment-word-tag-dismiss | "Dismiss hides the prompt" | as built: per reader, nothing written (dec.2026-11-14.word-tag-dismiss-hides-the-prompt) |
| q.legal-comment-word-tag-who-is-asked | "Lawyer admin and assignee" | changed: the prompt and count are drawn for legal admins and the assignee only (dec.2026-11-14.word-tag-prompt-legal-admins-and-assignee) |
| q.legal-comment-word-tag-add-grants-the-request | "Yes on the whole request" | as built: Change Deal Team add (dec.2026-11-14.word-tag-add-is-to-the-whole-request) |
| q.legal-comment-word-tag-tell-the-person | "In the app and email" | not built here: the notice is another PR (dec.2026-11-14.word-tag-person-told-in-app-and-email) |

Open, with evidence for the PM: q.legal-comment-word-tag-before-word-people-proven (#605 is live on orbit UAT as Word
Comments v33, deployment 23, now v35, and its go-live run matched; a one-way door is answered by the PM, not by evidence).

Answered 2026-11-15 by Vinay Khatri, the intake owner: q.legal-comment-word-tag-other-lawyers-count, "deal team can have
a lawyer apart from assignee": yes, a lawyer off the deal team is listed like anyone else
(dec.2026-11-15.word-tag-of-a-lawyer-is-listed). The draft's `LIST_TAGS_OF_LEGAL = false` goes to true and its `n_lg*`
role reads are removed; that backend change is not yet deployed.

Still open: q.legal-comment-word-tag-email-quotes-the-comment,
q.legal-comment-word-mention-drawn-as-written.
