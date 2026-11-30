---
id: book.answer-legal-review-comment-tell-the-mentioned
kind: generated
title: What happens when someone does this: Tell each person a review-table comment mentions, in the app and by email
status: generated
---

# What happens when: Tell each person a review-table comment mentions, in the app and by email

Action `legal-review-comment.tell-the-mentioned`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/tell-the-mentioned.md](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the action Comment on an answer of a review table, and @mention people; the action Reply to a comment thread on a review-table answer.
- **Its own rules:** 4 (1 decided, 3 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.mentions → keep; legal-review-comment.l.reply-mentions → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When a comment or a reply that @mentions people is sent (legal-review-comment.add, legal-review-comment.reply),
each person mentioned is told: a notice in the app's bell, and an email. Only Legal people can be mentioned, and a
Legal person without access is mentioned only once shared View before the comment is sent
(legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, who may is
q.legal-review-comment-who-may-share-by-mention), so everyone told can open what they are told of. The bell and an email for the same event already exist in the book for signing
events (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email). What the notice says,
and whether a person's notification switches cover it, are open. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/tell-the-mentioned.md](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md))

## 2. Rules it follows

#### legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email · Each person mentioned gets a notice in the app and an email
**When** a comment or a reply that mentions people is sent, **the system shall** give each person it mentions one notice in the app's bell and one email, once per person for that comment, however many times it names them.
- Status: decided.
- Example legal-review-comment.tell-the-mentioned.x.grace-and-nadia-are-told: Given Matt sends a comment on Brightline's Liability cap in Supplier renewals that mentions @Grace Lee twice and @Nadia Patel, shared View on sending. When the comment is added. Then Grace gets one notice in the bell and one email, not two; Nadia gets one of each; each says Matt mentioned them on Brightline MSA, Liability cap, in Supplier renewals, with a link to that comment, and holds none of Matt's words; Lena, Roger and Sam, who are on the table but not mentioned, get nothing; read back: Nadia opens the notice's link; the table opens at Matt's comment, which she can read with View.

#### legal-review-comment.tell-the-mentioned.r.what-the-notice-says · What the notice and the email hold, and never hold
**When** a mention notice is sent, **the system shall** say who mentioned the person, on which document, column and table, with a link that opens the table at that comment, and never hold the comment's words, another answer, or anything of the table beyond those names.
- Status: unknown; open: q.legal-review-comment-mention-notice-words.
- Example legal-review-comment.tell-the-mentioned.x.grace-and-nadia-are-told: Given Matt sends a comment on Brightline's Liability cap in Supplier renewals that mentions @Grace Lee twice and @Nadia Patel, shared View on sending. When the comment is added. Then Grace gets one notice in the bell and one email, not two; Nadia gets one of each; each says Matt mentioned them on Brightline MSA, Liability cap, in Supplier renewals, with a link to that comment, and holds none of Matt's words; Lena, Roger and Sam, who are on the table but not mentioned, get nothing; read back: Nadia opens the notice's link; the table opens at Matt's comment, which she can read with View.

#### legal-review-comment.tell-the-mentioned.r.the-author-is-not-told · A person who mentions themselves is not told
**If** a comment mentions its own author, **then the system shall** send that person no notice and no email.
- Status: unknown; open: q.legal-review-comment-mention-yourself.
- Example legal-review-comment.tell-the-mentioned.x.matt-mentions-himself: Given Matt writes a comment that mentions @Matt Rivera and @Grace Lee. When he sends it. Then Grace is told; Matt gets no notice and no email; read back: Matt's bell shows no notice for his own comment.

#### legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it · Whether a person's notification switches cover mentions
**While** a person has turned off a notification switch in Settings, **the system shall** send or hold back their review-table mention notices as q.legal-review-notices-and-the-switches settles.
- Status: unknown; open: q.legal-review-notices-and-the-switches.
- Example legal-review-comment.tell-the-mentioned.x.nadia-has-switches-off: Given Nadia has turned off her assignment switch in Settings. When Matt's comment mentions her. Then with the recommended answer of q.legal-review-notices-and-the-switches, Nadia is still told, as mentions are always sent; read back: Nadia's bell holds the mention notice.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **keep**. Each person mentioned in the first comment gets a notice and an email; nothing of their user changes.
  - Rule [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (its words are above).
- **legal-review-comment.l.reply-mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **keep**. Each person mentioned in a reply gets a notice and an email; nothing of their user changes.
  - Rule [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a notice is never copied, and a duplicated table carries no comments, so no mention of it is sent again.
- **deleted-link**: n/a, a comment deleted after it was sent leaves the notice and the email where they reached; the link then opens the thread without those words.
- **empty-input**: n/a, it runs only for a comment that mentions someone; one that mentions nobody sends nothing.
- **outside**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **outside-must-not-hold**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **outside-value**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **read-cap**: n/a, it reads the one comment, its answer and its table's name; no list of rows is read.
- **same-time**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **server-check**: n/a, no screen call starts it; it runs only on the server, behind a comment the server accepted.
- **time**: n/a, it is sent when the comment is sent; no digest, timer or time zone holds it back.
- **who-may**: n/a, no person starts it; it runs behind a comment or a reply whose sender may comment (legal-review-comment.add.r.everyone-on-the-table-comments).
- **who-receives**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).

## 8. Where the screen says something else

- screen.review-cell-card.send shows: <names> is notified.. What really happens: each person named gets one notice in the bell and one email now; nobody else on the table is told (rule [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-comment.add.r.everyone-on-the-table-comments](../part-10-review-tables/legal-review-comment/add.md) · Only people on the table comment, and not while it is archived (decided).

## 10. Open questions on the way

- [q.legal-review-comment-mention-notice-words](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) (one-way door, open): What does a mention notice say, in the bell and in the email, and may the email hold the comment's words? If no answer: wait.
- [q.legal-review-notices-and-the-switches](../part-10-review-tables/legal-review-row/tell-the-assignee.md) (one-way door, open): Do a person's notification switches cover review-table notices (assignment, mention, share)? If no answer: wait.
- [q.legal-review-comment-mention-yourself](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) (two-way door, open): A person mentions themselves in their own comment. Are they told? If no answer: no: the author is never told of their own mention.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
