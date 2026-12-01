---
who: Harshal Kotti
date: 2026-12-01
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1754, decided by engineering on 2026-12-01
---

# Engineering decision, 2026-12-01: a pinned prompt's row always shows its solid pin

Atlas LB-1754 asked why a pinned prompt shows its pin only while the row is hovered, when the chat
input prototype draws it always. Engineering decided it on 2026-12-01, since it is a looks question
about one row: it moves no stored data, deletes nothing, sends nothing and changes nobody's
permissions. Harshal Kotti decided it, matching the prototype exactly.

## The words

> a pinned prompt's row always shows its solid pin on the right, without hover; on hover the row
> shows Edit, Delete and Pin, as the prototype draws them; an unpinned row shows nothing on the
> right until it is hovered.

> change the looks row that says edit, delete and pin appear on hover, so a pinned row always shows
> its pin.

## What it means in the book

The prompt library's rows keep everything else they say: pinned rows above a divider and the rest
below, one line each, a pin or an unpin remembered and confirmed with a toast. What changes is only
which controls a row shows and when: a pinned row's pin is drawn solid and filled at all times, its
name leaves 30 pixels for it, and the other two controls (Edit and Delete) plus the pin on an
unpinned row wait for the row to be hovered or for the keyboard to be inside it, when the name
leaves 84 pixels for all three.

Nothing is stored differently: a pin is already per person and outlives one sitting. Carried by
dec.2026-12-01.a-pinned-prompt-always-shows-its-pin.
