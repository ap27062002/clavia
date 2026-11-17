---
id: decisions-review.lb-913-one-chat-per-playbook
kind: decisions-review
slice: slice.lb-913-one-chat-per-playbook
status: done
---

# Decisions review: slice.lb-913-one-chat-per-playbook

One new one-way door, already decided; two fixes against doors already decided before this
slice.

- **New**: should a playbook ever keep more than one chat, or should the chat page also accept a
  grant on an older, unstored chat? Permissions — a one-way door (CLAUDE.md). Put directly to
  Sujal Aggarwal in chat, 17 Nov 2026 (not through a PM question card, since the person who
  raised LB-913 and owns this answer was already in the conversation). Decided: one chat per
  playbook stays the rule; the chat page also accepts a related grant on the address's own case.
  Recorded as [dec.2026-11-17.one-chat-per-playbook](../../decisions/dec.2026-11-17.one-chat-per-playbook.md).
- obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id — already decided,
  dec.2026-11-02.playbook-stored-shape. The race fix changes no rule, only when the copilot is
  allowed to mount.
- chat-thread.r.only-the-starter-may-read-it — already decided, dec.2026-10-27.pm-is-the-reference,
  mechanism dec.2026-10-31.chat-sharing-follows-the-enterprise-chat. The own-row/link-row fix
  changes no rule, only a broken precedence pick inside code that already tried to follow it.

None of the three fixes changes stored data shape, sends a message to a real person, changes
anything for someone part way through a run, deletes data, or touches money. The nearest thing to
a second door — whether a person's own (weaker) role and the link's (stronger) role should ever
combine into one answer — was recognised during the code finder pass (code.6, hard-parts.md) and
deliberately left UNDECIDED rather than guessed: the existing, safer default (an own row wins
whenever it grants anything at all, however small) is kept, and the question is recorded as a
finding in cases.md §7 for the PM team to pick up if they want the two to combine instead.

No question is written to the PM team by this slice: the one real door was already answered,
directly, by the person who owns it.
