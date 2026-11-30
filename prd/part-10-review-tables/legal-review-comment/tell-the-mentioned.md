---
id: legal-review-comment.tell-the-mentioned
kind: action
thing: legal-review-comment
verb: domain
title: Tell each person a review-table comment mentions, in the app and by email
feature: feat.review-table-comments.scope.notices
who_may: [actor.lawyer, actor.legal-admin]
started_from: []
started_by: [legal-review-comment.add, legal-review-comment.reply]
touches: [legal-review-comment.l.mentions, legal-review-comment.l.reply-mentions]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Tell each person a review-table comment mentions, in the app and by email

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-tell-the-mentioned.md](../../answers/legal-review-comment-tell-the-mentioned.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When a comment or a reply that @mentions people is sent (legal-review-comment.add, legal-review-comment.reply),
each person mentioned is told: a notice in the app's bell, and an email. Only Legal people can be mentioned, and a
Legal person without access is mentioned only once shared View before the comment is sent
(legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view: only the owner, Edit and
Legal Admins may, and a View or Review person is not shown Legal people without access), so everyone told can open what they are told of. The bell and an email for the same event already exist in the book for signing
events (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email). What the notice says is
legal-review-comment.tell-the-mentioned.r.what-the-notice-says; whether a person's notification switches cover it is open. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email · Each person mentioned gets a notice in the app and an email
**When** a comment or a reply that mentions people is sent, **the system shall** give each person it mentions one notice in the app's bell and one email, once per person for that comment, however many times it names them.

```rule
id: legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email
ears: event
uses: [legal-review-comment.f.mentions, legal-review-comment.f.replies]
cases: [outside, who-receives]
states: []
status: decided
decision: dec.2026-11-30.review-table-notices
questions: []
examples: [legal-review-comment.tell-the-mentioned.x.grace-and-nadia-are-told]
sources:
  - pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email."
  - pm:request-2026-11-30-review-tables.md "Mentions notify in app and by email."
```

Who receives it is the people the comment names, each a Legal person, and nobody else: not the thread's author, not
the table's other people. Hitansh Chandra decided it in the request for the PM team, a one-way door (messages to
people); the run's decision page on review-table notices carries it once it is written, and this rule then names
that page.

#### legal-review-comment.tell-the-mentioned.r.what-the-notice-says · What the notice and the email hold, and never hold
**When** a mention notice is sent, **the system shall** say who mentioned the person, on which document, column and table, with a link that opens the table at that comment, and never hold the comment's words, another answer, or anything of the table beyond those names.

```rule
id: legal-review-comment.tell-the-mentioned.r.what-the-notice-says
ears: event
uses: [legal-review-comment.f.author, legal-review-comment.f.answer, legal-review-table.f.name]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-30.a-mention-notice-holds-no-comment-words
questions: []
examples: [legal-review-comment.tell-the-mentioned.x.grace-and-nadia-are-told]
sources:
  - pm:request-2026-11-30-review-tables.md "No words (Rec.)"
  - pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email."
```

The request gives no words for the notice or the email; that it never holds the comment's words is the PM's
answer to q.legal-review-comment-mention-notice-words. The names in it come from the table, the row and the
column at the moment it is sent, and the person's email address from their platform user; nothing is fixed on
one install.

#### legal-review-comment.tell-the-mentioned.r.the-author-is-not-told · A person who mentions themselves is not told
**If** a comment mentions its own author, **then the system shall** send that person no notice and no email.

```rule
id: legal-review-comment.tell-the-mentioned.r.the-author-is-not-told
ears: unwanted
uses: [legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: [who-receives]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.tell-the-mentioned.x.matt-mentions-himself]
sources:
  - pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email."
  - pm:request-2026-11-30-review-tables.md "No (Rec.)"
```

#### legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it · Whether a person's notification switches cover mentions
**While** a person has turned off a notification switch in Settings, **the system shall** send or hold back their review-table mention notices as q.legal-review-notices-and-the-switches settles.

```rule
id: legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it
ears: state
uses: [legal-review-comment.f.mentions]
cases: [who-receives]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-notices-and-the-switches]
examples: [legal-review-comment.tell-the-mentioned.x.nadia-has-switches-off]
sources:
  - pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email."
```

The PM left the switches question for later, so it stays open with nothing decided. The switches are ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets; the question sits on
legal-review-row.tell-the-assignee and covers assignments, mentions and shares together.

## 3. Examples

```example
id: legal-review-comment.tell-the-mentioned.x.grace-and-nadia-are-told
rules: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email, legal-review-comment.tell-the-mentioned.r.what-the-notice-says]
case: outside
states: []
given:
  - Matt sends a comment on Brightline's Liability cap in Supplier renewals that mentions @Grace Lee twice and @Nadia Patel, shared View on sending
when: the comment is added
then:
  - Grace gets one notice in the bell and one email, not two; Nadia gets one of each
  - each says Matt mentioned them on Brightline MSA, Liability cap, in Supplier renewals, with a link to that comment, and holds none of Matt's words
  - Lena, Roger and Sam, who are on the table but not mentioned, get nothing
  - read back: Nadia opens the notice's link; the table opens at Matt's comment, which she can read with View
proof: none
```

```example
id: legal-review-comment.tell-the-mentioned.x.matt-mentions-himself
rules: [legal-review-comment.tell-the-mentioned.r.the-author-is-not-told]
case: who-receives
states: []
given:
  - Matt writes a comment that mentions @Matt Rivera and @Grace Lee
when: he sends it
then:
  - Grace is told; Matt gets no notice and no email
  - read back: Matt's bell shows no notice for his own comment
proof: none
```

```example
id: legal-review-comment.tell-the-mentioned.x.nadia-has-switches-off
rules: [legal-review-comment.tell-the-mentioned.r.the-switches-may-cover-it]
case: who-receives
states: []
given:
  - Nadia has turned off her assignment switch in Settings
when: Matt's comment mentions her
then:
  - with the recommended answer of q.legal-review-notices-and-the-switches, Nadia is still told, as mentions are always sent
  - read back: Nadia's bell holds the mention notice
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.tell-the-mentioned~legal-review-comment.l.mentions | legal-review-comment.l.mentions | keep | each person mentioned in the first comment gets a notice and an email; nothing of their user changes | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email | decided | see legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.tell-the-mentioned~legal-review-comment.l.reply-mentions | legal-review-comment.l.reply-mentions | keep | each person mentioned in a reply gets a notice and an email; nothing of their user changes | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email | decided | see legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.tell-the-mentioned.k.same-time | same-time | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.tell-the-mentioned.k.copy | copy | n/a: a notice is never copied, and a duplicated table carries no comments, so no mention of it is sent again |
| legal-review-comment.tell-the-mentioned.k.outside | outside | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.tell-the-mentioned.k.who-receives | who-receives | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.tell-the-mentioned.k.who-may | who-may | n/a: no person starts it; it runs behind a comment or a reply whose sender may comment (legal-review-comment.add.r.everyone-on-the-table-comments) |
| legal-review-comment.tell-the-mentioned.k.server-check | server-check | n/a: no screen call starts it; it runs only on the server, behind a comment the server accepted |
| legal-review-comment.tell-the-mentioned.k.time | time | n/a: it is sent when the comment is sent; no digest, timer or time zone holds it back |
| legal-review-comment.tell-the-mentioned.k.empty-input | empty-input | n/a: it runs only for a comment that mentions someone; one that mentions nobody sends nothing |
| legal-review-comment.tell-the-mentioned.k.deleted-link | deleted-link | n/a: a comment deleted after it was sent leaves the notice and the email where they reached; the link then opens the thread without those words |
| legal-review-comment.tell-the-mentioned.k.read-cap | read-cap | n/a: it reads the one comment, its answer and its table's name; no list of rows is read |
| legal-review-comment.tell-the-mentioned.k.outside-value | outside-value | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |
| legal-review-comment.tell-the-mentioned.k.outside-must-not-hold | outside-must-not-hold | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.tell-the-mentioned.t.is-notified | screen.review-cell-card.send | <names> is notified. | each person named gets one notice in the bell and one email now; nobody else on the table is told | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-comment-mention-notice-words
blocks: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says]
ask: What does a mention notice say, in the bell and in the email, and may the email hold the comment's words?
options: [who mentioned them, the document, the column and the table, with a link that opens the table at the comment; never the comment's words (recommended) | the same, with the comment's words in full | the same, with the first line of the comment]
recommended: who mentioned them, the document, the column and the table, with a link that opens the table at the comment; never the comment's words
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No words (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the notice says who mentioned them, the document, the column and the table, with a link to the comment, and never the comment's words. Carried by dec.2026-11-30.a-mention-notice-holds-no-comment-words
```

One-way: it is a message to real people and decides what of a contract review leaves the app by email. Recommended
because an email can be forwarded outside the company, and the link opens the words only for someone with access.
```question
id: q.legal-review-comment-mention-yourself
blocks: [legal-review-comment.tell-the-mentioned.r.the-author-is-not-told]
ask: A person mentions themselves in their own comment. Are they told?
options: [no: the author is never told of their own mention (recommended) | yes: like anyone mentioned]
recommended: no: the author is never told of their own mention
default_if_no_answer: no: the author is never told of their own mention
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: no: the author is never told of their own mention, carried into legal-review-comment.tell-the-mentioned.r.the-author-is-not-told
```
