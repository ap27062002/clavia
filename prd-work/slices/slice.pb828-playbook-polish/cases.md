---
id: cases.pb828-playbook-polish
kind: cases
slice: slice.pb828-playbook-polish
change: chg.2026-11-20.pb828-playbook-polish
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.pb828-playbook-polish

## 1. What changes
PR #828 fixed Saumya's Slack reports (20 Nov) on the playbook opening skeleton, the status filter's icons, the chat divider beside a docked canvas, the jump-to-latest dots, and, in its second round, four more polish items (Send to Clavia, the other bug from that round, moved to its own change note and PR)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | archive | its page points at obj-lb-playbook.r.a-link-opens-one-playbook | yes |
| obj-lb-playbook.lb-playbook-archive-unarchive | obj-lb-playbook | restore | its page points at obj-lb-playbook.r.a-link-opens-one-playbook | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | keep | keep | this slice touches only obj-lb-playbook.r.a-link-opens-one-playbook's wording about the opening frame; it does not change archiving, so the existing ripple stands unchanged | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | same: no behaviour change, only the opening frame's wording changed | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | ripple | legal-request.l.playbook | keep | keep | same: no behaviour change, only the opening frame's wording changed | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | same: no behaviour change; the canvas still keeps a handle, not a record, and this slice's canvas change is only which frame is drawn before the first answer (screen.canvas.k.before-first-answer) | none | two-way | see canvas.r.the-frame-never-checks-what-it-points-at |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | ripple | chat-thread.l.playbook | keep | keep | same: no behaviour change, only the opening frame's wording and the Comment control's icon changed | none | two-way | see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | same: no behaviour change, only the opening frame's wording changed | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no row is added to this slice's required-row table. The hard-part judge (hard-parts.md) found one
related hard part, `hp.shared-statusfilter-tooltip-reaches-intake`: the `StatusFilter` control's
new "<Status> threads" tooltip is shared code and also reaches the Request intake pane's own
status tabs, a screen this slice's chg.md does not touch. This is a two-way door (no door word
applies: not permissions, money, law, privacy, stored data or a send to a real person), so it is
decided here, not sent to the PM: it becomes its own small follow-up,
`out of slice: slice.intake-comments-status-tooltip` (add a matching note to
`screen.request-page.tab-comments` naming the shared tooltip), rather than widening this PR.
o.01 is two-way: today.md marked it one-way-door no; it is a documentation gap on a second
screen caused by a shared component, not a decision about data, money, law, privacy or a
part-way state, so an agent may decide it, and the decision is "defer, out of slice" above.

## 8. Questions
None: this slice raises no one-way-door question for the PM. hard-parts.md's kept hard parts are
closed as proofs (hp.popmenu-mark-is-optional, hp.one-frame-three-entries,
hp.tooltip-text-must-stay-in-step) or as the out-of-slice follow-up above
(hp.shared-statusfilter-tooltip-reaches-intake).
