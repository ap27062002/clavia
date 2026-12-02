---
id: obj-lb-playbook.set-link-name
kind: action
thing: obj-lb-playbook
verb: domain
title: Give a playbook its link name at the first publish
feature: feat.playbooks-publish.scope.set-link-name
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.publish-playbook-dialog.publish-changes-publish, screen.publish-playbook-dialog.link-name]
started_by: []
touches: []
writes_fields: [obj-lb-playbook.f.unique-name]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Give a playbook its link name at the first publish

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-set-link-name.md](../../answers/obj-lb-playbook-set-link-name.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-playbook.set-link-name.r.the-link-name-is-set-once · The link name is set at the first publish and never changed
**When** a playbook is published for the first time, **the system shall** write its link name, and shall never change it after that: the field is locked in the dialog and a later publish keeps the stored one; once a name is stored the server refuses a different one and writes nothing, and answers the same name sent again (in any case) as done (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name).

```rule
id: obj-lb-playbook.set-link-name.r.the-link-name-is-set-once
ears: event
uses: [obj-lb-playbook.f.unique-name]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.set-link-name.x.ana-picks-vendor-msa]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "once stored, a different name is refused;"
  - fe:data/playbookAccess.ts "if (!args.viewerIsOwner || args.linkSet) return {}"
  - be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Set at the first publish and never changed after"
```

A playbook restored to drafts keeps its link name, and the link is broken until it is published
again (obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft).

#### obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact · No two artifacts of any kind share a link name
**If** the link name is already held by any artifact, a playbook or any other kind, **then the system shall** refuse the publish, write no link name, and say "This URL is already taken. Try another slug"; the server enforces it, so of two people who pick one name at once only one gets it, and the other's playbook stays a draft with no new version: the first publish carries the name and claims it before it writes a version.

```rule
id: obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact
ears: unwanted
uses: [obj-lb-playbook.f.unique-name]
cases: [bad-input, same-time]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name
questions: [q.playbook-link-name-scope]
examples: [obj-lb-playbook.set-link-name.x.a-taken-name, obj-lb-playbook.set-link-name.x.two-pick-one-name]
proofs: []
sources:
  - pm:answers.md "a link name the owner picks, unique across every kind of artifact, not only playbooks"
  - fe:data/playbookAccess.ts "This URL is already taken. Try another slug"
  - be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refuse: the address is taken; no version, the playbook stays a draft"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "draft, live or archived, already holds this link name"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "the earlier claim keeps it"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })"
```

#### obj-lb-playbook.set-link-name.r.the-link-name-shape · A link name is lower case letters, numbers and single dashes, at most 40
**When** the owner types a link name, **the system shall** keep it lower case, turn every run of other characters into one dash, drop dashes at the start and, when it is set, at the end, and cut it at 40; the box may show a dash at the end while the name is being typed, and Publish's own moment of setting it is what drops that dash, so the name that is written carries none, as dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing says; an emptied name goes back to the offered one, which is the title cut to fit, a dash and the last six characters of the key. The server shapes a name it is sent the same way before it stores it, so a direct call with capitals or spaces stores the shaped name (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name).

```rule
id: obj-lb-playbook.set-link-name.r.the-link-name-shape
ears: event
uses: [obj-lb-playbook.f.unique-name]
cases: [bad-input, empty-input]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.set-link-name.x.ana-picks-vendor-msa]
proofs: [proof.playbook-link-name-keeps-the-dash-at-the-end-while-typing]
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - pm:engineering-2026-11-30-lb-1296.md "box may show trailing - while typing, Publish trims it"
  - fe:data/playbookAccess.ts ".replace(/[^a-z0-9-]+/g, SEP)"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "shaped as the browser does it: lower case,"
  - fe:data/playbookAccess.ts "export const LINK_NAME_MAX = 40"
  - fe:data/playbookAccess.ts "typing; `linkCandidate` drops it when the name is committed"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "const committed = linkCandidate(raw) || defaultName"
```

#### obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link · A publish that does not happen keeps no link name
**If** the publish fails or is refused, **then the system shall** not write a link name for it: since LB-1299 the owner's first publish carries the name inside the publish call, which writes the name and the version together or neither, so the field stays open and the name is never held for a playbook that never went out.

```rule
id: obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link
ears: unwanted
uses: [obj-lb-playbook.f.unique-name]
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.set-link-name.x.a-refused-publish-frees-the-name]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "publish and the playbook stays a draft (LB-1299)"
```

Until LB-765 the link name was written before the publish, and a failed publish took it back
with a second browser write. From LB-765 to LB-1299 it was written after the publish, so a publish
whose name was taken in the meantime still went live with no link; now the publish call carries it.

## 3. Examples

```example
id: obj-lb-playbook.set-link-name.x.ana-picks-vendor-msa
rules: [obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-link-name.r.the-link-name-shape]
case: publish
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Vendor MSA!" has the key playbook-a1b2c3, and no artifact holds vendor-msa
when: Ana opens Publish, types "Vendor  MSA!" in the link field, and presses Publish
then:
  - the link name is vendor-msa, with no dash at the end
  - on her next open of Publish the field is locked
  - read back: Ben opens `/playbooks/vendor-msa/details` and sees the published "Vendor MSA!"
proof: none
```

```example
id: obj-lb-playbook.set-link-name.x.a-taken-name
rules: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact]
case: bad-input
states: [obj-lb-playbook.s.draft]
given:
  - a published document artifact already holds the link name nda
when: Ana types nda as the link name of her draft "NDA"
then:
  - the field says "This URL is already taken. Try another slug", and Publish is held back
  - nothing is written
proof: none
```

```example
id: obj-lb-playbook.set-link-name.x.two-pick-one-name
rules: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft and Ben's draft both offer the free name nda-mutual
when: both press Publish in the same second
then:
  - one of them is published with nda-mutual
  - the other is refused with "This URL is already taken. Try another slug" and stays a draft
proof: none
```

```example
id: obj-lb-playbook.set-link-name.x.a-refused-publish-frees-the-name
rules: [obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "NDA" has a clause the publish refuses
when: Ana picks nda-mutual and presses Publish
then:
  - the publish is refused, and "NDA" holds no link name
  - read back: Ben can then pick nda-mutual for his own playbook
proof: none
```

## 4. Ripple
None: the link name is not a link to a record. A copy never takes it
(obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries).

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.set-link-name.k.same-time | same-time | obj-lb-playbook.set-link-name.x.two-pick-one-name |
| obj-lb-playbook.set-link-name.k.copy | copy | n/a: a copy has no link name until its own first publish |
| obj-lb-playbook.set-link-name.k.outside | outside | n/a: nothing leaves Legal Brain; copying the link is the person's own act |
| obj-lb-playbook.set-link-name.k.who-may | who-may | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view |
| obj-lb-playbook.set-link-name.k.time | time | n/a: the name is written with the publish, once |
| obj-lb-playbook.set-link-name.k.part-done | part-done | obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link |
| obj-lb-playbook.set-link-name.k.call-fails | call-fails | obj-lb-playbook.set-link-name.x.a-refused-publish-frees-the-name |
| obj-lb-playbook.set-link-name.k.changed-while-open | changed-while-open | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact |
| obj-lb-playbook.set-link-name.k.empty-input | empty-input | obj-lb-playbook.set-link-name.r.the-link-name-shape |
| obj-lb-playbook.set-link-name.k.deleted-link | deleted-link | n/a: a link name is words, not a link to a record; the playbook it names is the one being published |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.set-link-name.t.available | screen.publish-playbook-dialog.link-name | This URL is available | today only playbooks are checked; a document artifact with the same name is not; the server claims the name before a first publish writes its version (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name) | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | no |
| obj-lb-playbook.set-link-name.t.taken | screen.publish-playbook-dialog.link-name | This URL is already taken. Try another slug | the name is held by another artifact; a publish refused this way writes no version and stays a draft (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name) | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | yes |
| obj-lb-playbook.set-link-name.t.copy-waits | screen.publish-playbook-dialog.link-name | The link will be available once the playbook is published | the link is written with the first publish, and the server never replaces it (dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name) | obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | yes |

## 8. Open questions

```question
id: q.playbook-link-name-scope
blocks: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact]
ask: A playbook's link name must be unique. Unique among playbooks, or among every kind of artifact?
options: [as the enterprise chat: unique across every kind of artifact (recommended); among playbooks only, as today]
recommended: as the enterprise chat: unique across every kind of artifact (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "a link name the owner picks, unique across every kind of artifact, not only playbooks". dec.2026-10-31.playbook-publish-follows-chargepoint carries it
```
