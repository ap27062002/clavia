---
who: Harshal Kotti
date: 2026-11-30
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1296, decided by engineering on 2026-11-30
---

# Engineering decision, 2026-11-30: the link name box and the dash at the end while typing

Atlas LB-1296 asked whether the link name box on the playbook Publish dialog should keep a `-` at the
end while a name is being typed, or whether every dash at the end must leave the box at once.
Engineering decided it on 2026-11-30, since it is a wording question about a field and moves no stored
data, deletes nothing, sends nothing and changes nobody's permissions.

## The words

> Keep option A: box may show trailing - while typing, Publish trims it.

> add one line to obj-lb-playbook.set-link-name.r.the-link-name-shape. No code change.

## What it means in the book

The box may show a dash at the end while the name is being typed, and the moment the name is set —
Publish — is what drops that dash, so the name that is written onto the playbook carries none. That
one line goes on obj-lb-playbook.set-link-name.r.the-link-name-shape, which already said a dash at the
end goes "when it is set" without ever saying which moment sets it; that is the gap this ticket found.

Nothing is stored differently: the name that lands on the playbook is the name the code already sets.

Carried by dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing.
