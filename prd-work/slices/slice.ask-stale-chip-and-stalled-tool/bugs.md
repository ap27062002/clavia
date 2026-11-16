---
slice: slice.ask-stale-chip-and-stalled-tool
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.ask-stale-chip-and-stalled-tool

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.stale-clause-chip-selects-wrong-paragraph | dev-loop | On the Tyson copy, 16.1 Jurisdiction was deleted in Word, then Clavia's earlier "Jurisdiction" chip (from an earlier turn) was clicked; it selected the unrelated 22.1 General Provisions clause (161 words) instead of saying the clause was gone. The locator's one flat threshold (about a third of the clause's words) let an unrelated paragraph win the click | request | code | book is right: legal-document.ask-in-pane.r.a-named-clause-is-a-chip; missed by write-proofs [card]: no proof row was ever written for this rule's own `not-found` case (a clause deleted, its chip clicked, selects nothing); `proofs: []` on the rule today | n/a | todo.239703 |
| bug.stalled-tool-answered-after-a-remount | dev-loop | "And who are the parties?", the second of two quick questions, sat on "Getting help from the tool Search Doc Text" for 4m45s or more, with no retry and no failure shown. The watchdog's own per-call state was thrown away on the Ask tab's own unmount (a pane switch from Ask to Playbook), and a copilot mounted again replaying the same call under a new id was a no-op, so the eventual answer still targeted the copilot that had gone away | request | code | book is right: legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls; missed by write-proofs [card]: no proof row was ever written for this rule covering a chat unmount/remount while a tool call is still pending; `proofs: []` on the rule today | n/a | todo.268568 |
