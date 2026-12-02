---
who: Harshal Kotti
date: 2026-11-30
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1373, decided by engineering on 2026-11-30
---

# Engineering decision, 2026-11-30: Retry after a failed name change in the header

Atlas LB-1373 filed the header's rename failure line: it showed with Retry, but pressing Retry stored
nothing, and the header went on showing the new name while the records still held the old one.
Engineering decided it on 2026-11-30, since it moves no stored data, deletes nothing, sends nothing and
changes nobody's permissions: the button does what it says.

## The words

> Retry must save the name. Keep the header words "Couldn't rename this artifact. Try again.", as the
> book gives them for the header.

> Change: in PlaybookArtifact.tsx saveRename, Retry marks the name as changed again and calls saveNow
> again, so a rename call is sent. The header shows the stored name until the save works.

## What it means in the book

The header's failure line keeps its words exactly as the book has them, and the rule
`obj-lb-playbook.rename.r.a-failed-rename-says-so` gains the two things it never said: pressing Retry
sends the rename again and stores the name, and until the name is stored the header shows the name the
records hold, never the one that failed.

Nothing is stored differently: the same `rename` op is sent, and the same name lands.

Carried by dec.2026-11-30.retry-after-a-failed-rename-saves-the-name.
