---
id: dec.2026-11-19.a-reply-reaches-only-the-people-it-names
kind: decision
title: A reply under a note reaches legal, its writer and the people the reply names, nobody else
status: agreed
---

# A reply under a note reaches legal, its writer and the people the reply names, nobody else

## 1. Question
When legal's internal note names two people outside legal (say the person who asked and a deal-team member) and one of them replies under it in their requester view, who sees that reply? Your words cover the people a reply itself tags: during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role. Still open: the people the note names whom the reply does not tag. Today the requester view's Reply box has no tag picker, so a reply tags nobody and outside legal only its writer sees it; Add Note itself stores whatever tags a caller sends.

## 2. Choice

```decision
id: dec.2026-11-19.a-reply-reaches-only-the-people-it-names
question: Today the requester view's Reply box has no tag picker, so a reply tags nobody and outside legal only its writer sees it; Add Note itself stores whatever tags a caller sends.
options: [legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now) (recommended) | legal and the writer only: a reply never tags, and Add Note drops the tags a Non-Legal caller sends on a reply | also everyone outside legal whom the note names, for replies written from now on only | also everyone outside legal whom the note names, replies already written included]
chosen: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
reason: pm:answers.md "legal, the writer, and anyone the reply itself names, and nobody else the note names"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-activity-who-sees-a-reply-to-a-named-line]
changes: [legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, legal-activity.legal-intake-add-note.t.never-shown-a-note, legal-activity.legal-intake-add-note.t.posted-toast]
may_change_if: the Reply box gets a tag picker, or the PM wants a reply to reach everyone the note names
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-659 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. 
