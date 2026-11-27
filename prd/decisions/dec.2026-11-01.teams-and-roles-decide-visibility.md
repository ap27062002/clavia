---
id: dec.2026-11-01.teams-and-roles-decide-visibility
kind: decision
title: Teams × Roles decide what each person sees — requests, messages, comments and mentions
status: agreed
---

# Teams × Roles decide what each person sees — requests, messages, comments and mentions

## 1. Question

Who may read a request was settled on 2026-10-31 by groups — legal, the requester, the deal team
(dec.2026-10-31.simple-request-accessibility). What no answer gave the book yet was a role layer:
whether anybody sees requests beyond the ones they are on, how far a manager sees into their
people's work, which comments and messages each kind of person reads, and who a reply may tag. The
PM gave the whole of it today, in one piece, as
`prd-work/pm/request-2026-11-01-teams-roles-visibility.md`.

## 2. Choice

```decision
id: dec.2026-11-01.teams-and-roles-decide-visibility
question: What decides which requests, messages, comments and mentions each person sees?
options: [the Teams by Roles matrix the PM gave: two teams (Legal, Non-Legal) crossed with three roles (Admin, Senior, Junior) plus a reporting line, the role picking which requests show and the team picking the view and the comment layer (recommended); only the team overlay now, with the role layer waiting until the developers have mapped it onto the platform's stored roles; keep the 2026-10-31 group answer alone and treat roles as a Settings concern outside this book]
chosen: the Teams by Roles matrix the PM gave: two teams (Legal, Non-Legal) crossed with three roles (Admin, Senior, Junior) plus a reporting line, the role picking which requests show and the team picking the view and the comment layer
reason: pm:request-2026-11-01-teams-roles-visibility.md "Roles > Admin , Senior , Junior" and pm:request-2026-11-01-teams-roles-visibility.md "Teams > Legal , Non - Legal" — the PM gave the model whole, request visibility by role, the team overlays, the comment and message layer, and the mention boundary, all in her own words today
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-request-role-visibility, q.legal-request-reporting-line, q.legal-comment-role-visibility, q.legal-activity-messages-column-by-role, q.legal-activity-mention-outside-the-deal-team, q.legal-document-download-assignee-reads-all, q.legal-activity-a-tag-grants-sight-and-reply]
changes: [legal-request.r.roles-widen-who-may-read, legal-request.r.a-junior-reports-to-one-named-senior, legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them, legal-activity.r.a-tagged-reply-moves-nothing]
```

## 3. Why

### The matrix, stated once

This table is the model's one home. Every per-thing rule points here and states only its own slice;
none of them restates the table.

| | Admin | Senior | Junior |
|---|---|---|---|
| **which requests show** | every request, and all the things inside each | their own and their reportees', and all the things inside those | only their own |
| **may raise a request** | yes | yes | yes |

"Their own" was read more narrowly later. On the Legal side a Junior or Senior reads only the requests
they are on (raised, assigned to them, on its Deal Team) or that were shared with them, and no longer
every request: see legal-request.r.who-may-read-a-request (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads,
dec.2026-11-19.only-a-legal-admin-reads-every-request, dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request).

The role picks the set of requests; the team picks what a shown request looks like and which of its
comments and messages the person reads:

| | on the Legal team | on the Non-Legal team |
|---|---|---|
| **the view** | the legal view, with no per-doc access gate — one who sees the request sees its documents (legal-request.r.who-may-read-a-request already says so) | the requester view: may access the activity, reply, and take part in the convo |
| **comments and messages** | all the comments, whatever the role (senior legal by inference — see below) | the requester view's messages column: the items they are tagged in on the request, plus the doc comments they are tagged in. Junior: only their own. Senior: all they are tagged in |
| **replies** | may reply to anything they see | may reply to anything they see |
| **mentions in a reply** | may mention anyone on the deal team; tagging somebody outside it raises an alert offering to add that person to the deal team, and the tag lands once they are on it | may mention anyone on the deal team; may not tag outside it — the tag is refused |

Sources, line by line: requests by role
(`pm:request-2026-11-01-teams-roles-visibility.md "Admin > view all requests , raise request , see all the things inside"`,
`pm:request-2026-11-01-teams-roles-visibility.md "see all the things inside of their and their junior / reportee"`,
`pm:request-2026-11-01-teams-roles-visibility.md "Junior > view only their requests , raise request"`);
the team overlays
(`pm:request-2026-11-01-teams-roles-visibility.md "Legal > legal view , no per doc access"`,
`pm:request-2026-11-01-teams-roles-visibility.md "Non-legal >> requester view , can access activity reply , take part in convo"`);
comments and messages
(`pm:request-2026-11-01-teams-roles-visibility.md "junir legal and legal admin can see all the comments"`,
`pm:request-2026-11-01-teams-roles-visibility.md "they can see all the tagged items of them in request"`,
`pm:request-2026-11-01-teams-roles-visibility.md "a junior non legal can see only their messages of request and"`,
`pm:request-2026-11-01-teams-roles-visibility.md "they are tagged and all can post their replied respectively"`);
mentions
(`pm:request-2026-11-01-teams-roles-visibility.md "they can also mention anyone from the deal team"`,
`pm:request-2026-11-01-teams-roles-visibility.md "if someone is tagged outside the deal team the non legal cannot do"`,
`pm:request-2026-11-01-teams-roles-visibility.md "they get a alert to add them the"`).

### The edges carried with it

**It extends the 2026-10-31 group answer; it reverses nothing.** `pm:answers.md:110` said who is
*on* a request — legal, the requester, the deal team. Today's role layer sits on top and widens it
in exactly two named directions: an Admin sees every request regardless of being on it, and a
Senior adds their reportees' requests. A Junior gets nothing the group answer did not already give.
dec.2026-10-31.simple-request-accessibility therefore stands unchanged beneath this one.

**The reporting line is part of the model; its build is deferred.** Each junior has one named
senior, and that line is what "their reportees" means — the PM answered it in as many words today
and placed it later:
`pm:answers.md "each junior has a named senior — but will come later in the flow"`.
So the book writes the line as the model and owes no store, screen or mapping for it tomorrow.

**Senior Legal's comment visibility is an inference, not her words.** The request names
"junir legal and legal admin"; a senior is read as included because every narrower reading has a
senior seeing less than their junior
(`pm:request-2026-11-01-teams-roles-visibility.md "reading is absurd (a senior seeing less than their junior). Inference marked on the row."`).
The inference mark travels onto
legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags and is not to be dropped.

**A tag grants sight and reply in both places, and what the reply does is a marked reading.** Asked
the next day whether a tagged person can reply through the requester view's conditional "Legal needs
something from you" board in both conditions — tagged in a doc comment, and tagged in an activity
message — and what a tagged person's reply does to the request, the PM answered verbatim
(`pm:answers.md "the tagged person would be able to see their messages and comments and will be able to reply to that thus"`),
answering q.legal-activity-a-tag-grants-sight-and-reply. Sight and reply are her words, for both
places at once: doc comments already behave this way (the per-comment reply gated by mention), and
activity messages must too. What the reply does to the request is not her words: the answer names no
effect, and it was given to a question whose subject was exactly that, so it is read as **just a
reply** — a tagged person's reply lands on the thread and moves nothing, and only the requester
answering through the waiting board flips the wait back to legal. That reading is marked where it
sits, exactly as the Senior-Legal inference above is, and is overturnable in one line. It is carried
by legal-activity.r.a-tagged-reply-moves-nothing, which also keeps the board the requester's own.

**The mention boundary fits what the deal team already is.** A legal member adding somebody to the
deal team through the alert is a deal-team change, and `pm:answers.md:113` already allows exactly
that set to make one: "legal, and the person the request is assigned to, and nobody else".

**One already-open door closes with it.** q.legal-document-download-assignee-reads-all asked
whether a non-legal assignee reads every comment thread in a downloaded Word copy. Under today's
model a Non-Legal reader, assignee or not, sees only what they are tagged in, so the answer is no —
a non-legal assignee reads like anyone else, and the shipped carve-out that hands them every thread
is a defect for the developers (`f.download-hands-a-non-legal-assignee-every-thread` in
`prd-work/findings.md`).

**What the PM did not say stays unsaid.** Nothing here maps Admin, Senior or Junior onto the
platform's stored roles (`admin` / `lawyer` today) or onto the spec's §14.4 teams — that mapping is
the developers' once the model is settled, and no rule under this decision may assume one. Nothing
here changes who may delete, approve, or send for signature. And nothing in the code has a senior,
a junior or a reportee today: every rule under this decision is `decided` with no code behind it.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
