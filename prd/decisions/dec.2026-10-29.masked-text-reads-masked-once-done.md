---
id: dec.2026-10-29.masked-text-reads-masked-once-done
kind: decision
title: Masked free text is replaced, whole, by one fixed sentence
status: agreed
---

# Masked free text is replaced, whole, by one fixed sentence

> **This decision no longer applies.** It picked the words a masked value holds, and nothing is masked
> any more: [dec.2026-10-29.nothing-is-masked-access-is-the-protection](dec.2026-10-29.nothing-is-masked-access-is-the-protection.md)
> dropped masking the same day. Since 2026-10-31 no running automation writes the sentence below,
> because neither run that can finish a request hands it to the mask any more
> (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_7.json:22 "LB-95: a move into Done no longer calls Mask at completion (nothing is masked)."),
> and no stored request or thread line holds it. `Mask at completion` itself still exists, uncalled,
> and still writes this sentence if anyone runs it; retiring it is a separate step for the owner.
> The page is kept as the record of what LB-95 first built
> (chg.2026-10-31.masking-switched-off).

## 1. Question
dec.2026-10-29.kept-for-ever-and-only-free-text-masked settles that free text is masked once a request
is done, and which free text that is. It does not say what a masked value is replaced with. Nothing in
the book, the PM answers or the prototype names a masked value, so the build had to pick one.

## 2. Choice

```decision
id: dec.2026-10-29.masked-text-reads-masked-once-done
question: What does a masked free-text value hold once the request is done?
options: [the whole value is replaced by the fixed sentence "Masked once the request was done."; the value is emptied; the value is kept in part, with the personal words starred out]
chosen: the whole value is replaced by the fixed sentence "Masked once the request was done."
reason: the PM decided that the free text is masked, pm:answers.md:26 "what is masked once the request is done is the free text only", and none of the three options keeps more or less of it than another, except the third, which keeps words and so is not masking at all and would need a finder for personal words that nobody has decided. Between the other two, a fixed sentence tells a reader of the thread why a note has no words, where an empty value reads as a note that was posted blank; and a fixed sentence can be found again exactly, so a later change of wording is a find-and-replace on one string.
door: two-way
decided_by: build agent for LB-95 (delegated by Sujal Aggarwal, 2026-10-29); step: recommended
date: 2026-10-29
answers: []
changes: [legal-request.r.names-stay-and-free-text-is-masked, legal-activity.r.names-stay-and-free-text-is-masked]
door_tests:
- stored data: no in the door's sense: the PM's decision is what rewrites the stored text; this picks only which fixed string the rewrite writes, in a field whose shape (text) does not change
- people part way: no, nobody waits on a masked line
- deletes data: no beyond what the PM decided; the masking itself is the PM's one-way door, and the marker is the same loss as any other replacement
- sends to real people: no, nothing leaves the app
- money: no
- law or privacy: no in the door's sense: every option removes the same personal words; the marker holds no personal value
- permissions: no
may_change_if: the PM or the screen design names other words for a masked value; every masked value is the one string above, so it can be rewritten in one pass
```

## 3. Why
Masking is the PM's decision and is not reopened here. What this page adds is only the string a masked
value holds, so that a reader of a done request sees why the words are gone. The same string is used on
the request (`detail`) and on the thread (`what` of a note or a reply, and `msg.body` of a message).
