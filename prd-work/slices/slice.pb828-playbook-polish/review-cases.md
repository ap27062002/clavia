---
slice: slice.pb828-playbook-polish
round: 1
status: done
checked: [obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook]
skill_version: git:746d10f0 files:882d9a07
---

# Review: slice.pb828-playbook-polish, round 1

Rows checked: 1 (the file-order #5 ripple row, section 3, sample rule — 6 non-one-way rows, fewer
than 10 but not fewer than 5, so row 1 of the "every 5th" sequence starting at 5 is checked).
One-way rows checked: 0 (cases.md has none; section 1 has no "two-way: no one is part way
through" line to add to the list). Also checked section 7's "Other rows" text (the slice's only
non-trivial judgment call, not part of the numbered sample but reviewed per the task brief).

## Row 5: `obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook`

- cases.md's row says `keep`, reason "no behaviour change, only the opening frame's wording and
  the Comment control's icon changed", source "see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers".
- The book's own ripple table (`prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md`,
  section 4) carries the same row: `obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook
  | chat-thread.l.playbook | keep | the playbook's chat keeps its address and still opens for an
  editor | ... | decided | see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers`. This
  matches cases.md's claim exactly — the book already says `keep` for this ripple, decided, not
  `unknown`.
- The cited source exists and says what's claimed: `prd/part-2-playbooks/obj-lb-playbook/00-about.md`
  line 31 names the rule `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers` ("Who may see
  it and who may change it are rules on this page"), and line 334 confirms an Admin or Contributor
  on the playbook's own chat may edit it — the rule this ripple's "still opens for an editor"
  rests on.
- This slice's chg.md (section 3) touches only `obj-lb-playbook.r.a-link-opens-one-playbook`
  (the opening-frame wording) and `screen.thread-screen.comment` (the Comment icon). Neither
  rule governs archiving, who may edit, or the chat's address/link behaviour. No row in chg.md
  changes `obj-lb-playbook.lb-playbook-archive-archive` itself. So "this slice makes no
  behavioural change to archiving" holds.
- Given/When/Then check: a paused archive, or an editor opening the chat the instant after an
  archive, still resolves to the same `editors-are-the-owner-and-chat-openers` gate this slice
  does not touch — no new condition this change introduces could flip `keep` to anything else.
- Door: two-way is correct — nothing here changes what is sent, who is mid-process, stored shape,
  or deletes data.

No fault found on this row.

## Section 7: `hp.shared-statusfilter-tooltip-reaches-intake` / `o.01`

- Claim: the `StatusFilter` component's new `Tip` tooltip (`"${COMMENT_STATUS_LABEL[key]} threads"`)
  is shared code, drawn both by the Request intake pane's own status tabs and by the Playbook
  comments panel.
- Verified in code: `app/src/clavia/intake/CommentsPane.tsx` line 1459 defines
  `<Tip key={key} label={`${COMMENT_STATUS_LABEL[key]} threads`}>` inside the exported
  `StatusFilter` function, used by `CommentsPane.tsx` itself at line 2321 (the intake pane's own
  All/Open/Replied/Resolved tabs) and imported and used by
  `app/src/clavia/playbooks/PlaybookComments.tsx` (`import { ... StatusFilter ... } from
  '@/clavia/intake/CommentsPane'`, line 20; used at line 341 with `statuses={['open', 'resolved']}`).
  The sharing claim is real, not approximate.
- Door-word check (LINE.md's one-way-door list: stored data shape, messages to real people,
  changes for people part way through, deleting data, money, law, privacy, permissions): none
  apply. The tooltip is a hover-only label on an existing, unchanged set of status tabs; it reads
  no data, writes nothing, and does not change who may see or do anything. Reasonable two-way-door
  call — no PM question needed.
- cases.md section 7's resolution ("defer, out of slice:
  `slice.intake-comments-status-tooltip`") and today.md's open point o.01 (marked
  one-way-door: no) agree with this reading.

No fault found on this item.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
