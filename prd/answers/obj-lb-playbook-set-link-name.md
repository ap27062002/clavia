---
id: book.answer-obj-lb-playbook-set-link-name
kind: generated
title: What happens when someone does this: Give a playbook its link name at the first publish
status: generated
---

# What happens when: Give a playbook its link name at the first publish

Action `obj-lb-playbook.set-link-name`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/set-link-name.md](../part-2-playbooks/obj-lb-playbook/set-link-name.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the link name after /playbooks/; fixed after the first publish" on Publish Playbook (Playbook URL); "Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason" on Publish Playbook (the foot of the dialog).
- **Where the code starts it:** `screen.publish-playbook-dialog.publish-changes-publish`, `screen.publish-playbook-dialog.link-name`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Before a playbook's first publish, the Publish dialog offers a link name, `/playbooks/<name>`, which
the owner may change. Pressing Publish writes it on the playbook, and from then on it is fixed. The
copied link is `/playbooks/<name>/details` (obj-lb-playbook.r.a-link-opens-one-playbook).

The PM decided a link name is unique across every kind of artifact, not only playbooks. Since
LB-765 it is checked server-side, by `set_link_name` on `LB | playbook.edit`
(obj-lb-playbook.r.every-write-checks-the-editor) — still against playbooks only, not every kind
of artifact, so that part of the gap (q.playbook-link-name-scope's "every kind of artifact" is
not yet built) stays. Since LB-1177 `set_link_name` holds the name the way the publish does: it
looks at every other playbook in any status (draft, live or archived), claims the name, reads again,
and of two playbooks that claimed it at once the earlier claim keeps it while the later one gives
it back and is refused with "This URL is already taken. Try another slug". Until LB-765 the write itself was a browser write, checked in the browser
before and again after it (obj-lb-playbook.r.the-browser-writes-the-row-itself, removed); nothing
on the store keeps two rows from holding one name
(fe:data/playbooks.ts "Two rows can hold one name: nothing on the store stops it"), so the second,
server-side check is what actually holds the line now. Since LB-1299 the owner's first publish
carries the name inside the publish automation itself, which claims it before any version is
written, so a taken name refuses the whole publish; `set_link_name` is left for an owner whose press
publishes nothing, and a viewer who is not the owner sends no name at all
(dec.2026-11-30.the-link-name-rides-on-the-publish).

(from [part-2-playbooks/obj-lb-playbook/set-link-name.md](../part-2-playbooks/obj-lb-playbook/set-link-name.md))

## 2. Rules it follows

#### obj-lb-playbook.set-link-name.r.the-link-name-is-set-once · The link name is set at the first publish and never changed
**When** a playbook is published for the first time, **the system shall** write its link name, and shall never change it after that: the field is locked in the dialog and a later publish keeps the stored one; once a name is stored the server refuses a different one and writes nothing, and answers the same name sent again (in any case) as done (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name).
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.set-link-name.x.ana-picks-vendor-msa: Given Ana's draft "Vendor MSA!" has the key playbook-a1b2c3, and no artifact holds vendor-msa. When Ana opens Publish, types "Vendor  MSA!" in the link field, and presses Publish. Then the link name is vendor-msa, with no dash at the end; on her next open of Publish the field is locked; read back: Ben opens `/playbooks/vendor-msa/details` and sees the published "Vendor MSA!".

#### obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact · No two artifacts of any kind share a link name
**If** the link name is already held by any artifact, a playbook or any other kind, **then the system shall** refuse the publish, write no link name, and say "This URL is already taken. Try another slug"; the server enforces it, so of two people who pick one name at once only one gets it, and the other's playbook stays a draft with no new version: the first publish carries the name and claims it before it writes a version.
- Status: decided; answered: q.playbook-link-name-scope.
- Example obj-lb-playbook.set-link-name.x.a-taken-name: Given a published document artifact already holds the link name nda. When Ana types nda as the link name of her draft "NDA". Then the field says "This URL is already taken. Try another slug", and Publish is held back; nothing is written.
- Example obj-lb-playbook.set-link-name.x.two-pick-one-name: Given Ana's draft and Ben's draft both offer the free name nda-mutual. When both press Publish in the same second. Then one of them is published with nda-mutual; the other is refused with "This URL is already taken. Try another slug" and stays a draft.

#### obj-lb-playbook.set-link-name.r.the-link-name-shape · A link name is lower case letters, numbers and single dashes, at most 40
**When** the owner types a link name, **the system shall** keep it lower case, turn every run of other characters into one dash, drop dashes at the start and, when it is set, at the end, and cut it at 40; the box may show a dash at the end while the name is being typed, and Publish's own moment of setting it is what drops that dash, so the name that is written carries none, as dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing says; an emptied name goes back to the offered one, which is the title cut to fit, a dash and the last six characters of the key. The server shapes a name it is sent the same way before it stores it, so a direct call with capitals or spaces stores the shaped name (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name).
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.set-link-name.x.ana-picks-vendor-msa: Given Ana's draft "Vendor MSA!" has the key playbook-a1b2c3, and no artifact holds vendor-msa. When Ana opens Publish, types "Vendor  MSA!" in the link field, and presses Publish. Then the link name is vendor-msa, with no dash at the end; on her next open of Publish the field is locked; read back: Ben opens `/playbooks/vendor-msa/details` and sees the published "Vendor MSA!".

#### obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link · A publish that does not happen keeps no link name
**If** the publish fails or is refused, **then the system shall** not write a link name for it: since LB-1299 the owner's first publish carries the name inside the publish call, which writes the name and the version together or neither, so the field stays open and the name is never held for a playbook that never went out.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.set-link-name.x.a-refused-publish-frees-the-name: Given Ana's draft "NDA" has a clause the publish refuses. When Ana picks nda-mutual and presses Publish. Then the publish is refused, and "NDA" holds no link name; read back: Ben can then pick nda-mutual for his own playbook.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [obj-lb-playbook.set-link-name.x.a-refused-publish-frees-the-name](../part-2-playbooks/obj-lb-playbook/set-link-name.md). Given Ana's draft "NDA" has a clause the publish refuses. When Ana picks nda-mutual and presses Publish. Then the publish is refused, and "NDA" holds no link name; read back: Ben can then pick nda-mutual for his own playbook.
- **changed-while-open**: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact](../part-2-playbooks/obj-lb-playbook/set-link-name.md) · No two artifacts of any kind share a link name (decided; answered: q.playbook-link-name-scope).
- **copy**: n/a, a copy has no link name until its own first publish.
- **deleted-link**: n/a, a link name is words, not a link to a record; the playbook it names is the one being published.
- **empty-input**: [obj-lb-playbook.set-link-name.r.the-link-name-shape](../part-2-playbooks/obj-lb-playbook/set-link-name.md) · A link name is lower case letters, numbers and single dashes, at most 40 (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **outside**: n/a, nothing leaves Legal Brain; copying the link is the person's own act.
- **part-done**: [obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link](../part-2-playbooks/obj-lb-playbook/set-link-name.md) · A publish that does not happen keeps no link name (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **same-time**: [obj-lb-playbook.set-link-name.x.two-pick-one-name](../part-2-playbooks/obj-lb-playbook/set-link-name.md). Given Ana's draft and Ben's draft both offer the free name nda-mutual. When both press Publish in the same second. Then one of them is published with nda-mutual; the other is refused with "This URL is already taken. Try another slug" and stays a draft.
- **time**: n/a, the name is written with the publish, once.
- **who-may**: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view](../part-2-playbooks/obj-lb-playbook/set-audience.md) · Only the owner sets who can view a playbook and its link name (decided; answered: q.obj-lb-playbook-who-sets-the-audience).

## 8. Where the screen says something else

- screen.publish-playbook-dialog.link-name shows: This URL is available. What really happens: today only playbooks are checked; a document artifact with the same name is not; the server claims the name before a first publish writes its version (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name) (rule [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact](../part-2-playbooks/obj-lb-playbook/set-link-name.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view](../part-2-playbooks/obj-lb-playbook/set-audience.md) · Only the owner sets who can view a playbook and its link name (decided; answered: q.obj-lb-playbook-who-sets-the-audience).

## 10. Open questions on the way

- [q.obj-lb-playbook-who-sets-the-audience](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Who may pick who can view a playbook, and set its link name? This was asked together with who may publish, and on 2026-11-17 only the publishing half was answered: a Legal Admin may publish any playbook. Whether the same Admin may change who a playbook is shared with was not said. Today's code: the owner alone. If no answer: wait.
- [q.playbook-link-name-scope](../part-2-playbooks/obj-lb-playbook/set-link-name.md) (one-way door, answered): A playbook's link name must be unique. Unique among playbooks, or among every kind of artifact? If no answer: wait.
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
