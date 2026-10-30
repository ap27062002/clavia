---
id: dec.2026-10-29.nothing-is-masked-access-is-the-protection
kind: decision
title: Nothing is masked; who may reach a request is the whole of the protection
status: agreed
---

# Nothing is masked; who may reach a request is the whole of the protection

## 1. Question
Masking at completion was settled earlier the same day as reaching the free text only — the words a requester typed and the bodies of messages — and the question left open was which of the request's other personal values it also reached. The answer went the other way and dropped masking altogether.

## 2. Choice

```decision
id: dec.2026-10-29.nothing-is-masked-access-is-the-protection
question: Which of the request's other personal values does the masking at completion reach?
options: [all of them: anything personal on the request is masked once it is done, and the named two were examples rather than the list; the typed address and the seeded source state as well, because both hold words a person typed, and not the AI summary, which is the record of what Clavia decided; only the two named, and the other four stay for ever like a member's name]
chosen: none of the three: nothing is masked at all, and the access rules are made real instead
reason: the PM answered on 2026-10-29, pm:answers.md:36 "nothing is masked at all: masking is the wrong tool and it is dropped". Their ground is that masking and access control were two protections done partly, and that the second is the one that matters: pm:answers.md:36 "Who may reach a request is the protection, so the access rules are to be made real instead". So the free text that was to be masked at completion is not masked either, and what replaces it is an authority check on the requester view and a check on who is posting.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.obj-lb-request-what-else-is-masked-at-completion]
changes: [obj-lb-request.r.history-keeps-every-word-for-ever, obj-lb-request.keep.for-ever, obj-lb-request.f.detail, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request.conflict.history-personal, obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever, obj-lb-request-activity.keep.with-request, obj-lb-request-activity.history.timeline, obj-lb-request-activity.conflict.history-personal, duty.intake-keep-request, legal-request.r.every-word-is-kept-and-nothing-is-masked, legal-request.history.activity, legal-request.keep.for-ever, legal-activity.r.a-thread-row-is-kept-whole-and-for-ever, legal-activity.history.thread, legal-activity.keep.with-request, legal-comment.r.a-thread-is-kept-whole-and-for-ever, legal-comment.history.activity-line, legal-comment.keep.with-request, legal-document.history.version-line, legal-document.keep.for-ever, legal-document.conflict.history-personal, legal-intake-settings.keep.with-the-workspace]
may_change_if: the access rules are built and found not to be enough on their own, or a records rule requires a value to be unreadable rather than merely unreachable
```

## 3. Why

### What this changes in dec.2026-10-29.kept-for-ever-and-only-free-text-masked
[dec.2026-10-29.kept-for-ever-and-only-free-text-masked](dec.2026-10-29.kept-for-ever-and-only-free-text-masked.md) was made by the same person hours earlier. **Its masking half is replaced and its retention half stands.**

- **Replaced:** that a request's free text is masked once the request is done. Nothing is masked now, at completion or ever.
- **Standing:** that a request and its activity thread are kept for ever and nothing sweeps them away; and that a member's name stays, which `q.obj-lb-request-member-name-erasure` then confirmed outright on pm:answers.md:34 "nothing takes a name out: it stays".

Its `may_change_if` read "a staff erasure request has to be met and no erase exists to meet it with". That is not what happened — this change removes a protection rather than adding one — so this is a replacement of the masking half, not that decision moving under its own terms.

### The whole position, in one place
Five answers made hours apart settle one thing between them, and no single row carries all of it, so it is written here once and pointed at from the rows.

1. **Records are kept for ever.** Nothing sweeps a request, its thread, its documents or their versions away on a timer.
2. **Nothing is masked.** Not the words a requester typed, not a message body, not the typed address, not the AI summary, not the seeded source state.
3. **Nothing is erased.** No operation takes a person's name out of a row that holds it, and none is to be built for now, so a request to be forgotten cannot be met.
4. **The one erasure is a person pressing Delete**, under [dec.2026-10-28.delete-is-a-hard-delete](dec.2026-10-28.delete-is-a-hard-delete.md), which takes a whole request and everything under it at once.
5. **So the only protection on any of this is who may reach a request** — and that is the part this decision leans on.

### The protection this rests on does not exist yet
This is the sentence a reader must not come away without. Every value listed above now sits in the store in clear, for ever, and the only thing standing between it and a reader is an access check. **Those checks are not built.** `f.requester-view-leaks-every-request` is the open finding for the worst of it, and `obj-lb-request.add-stakeholder` sets out what that page lets through today. `check_details` resolves nobody. Nothing tests who is posting.

Four answers of the same day are the rules that would make the protection real, and each is written as a target on the page that owns it: the requester view's read asking the server for marked rows only (pm:answers.md:37), `check_details` gated like the other four automations (pm:answers.md:38), the requester view resolving who is asking before any stakeholder is given a seat on it (pm:answers.md:39), and a status row reaching the requester while the note typed with it is kept off their page (pm:answers.md:40). Until those are built, this decision has traded a protection that was partly there for one that is not there at all, and the book says so rather than implying the trade is already made.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
