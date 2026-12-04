# Fix round 3 (chat flow, 3 Dec 2026)

| Finding | Fixed | What changed |
|---|---|---|
| F1 (blocking) | yes | conv.template-drafting.x.a-consulting-agreement-reply: skipped questions move from Built from your answers to Added beyond your answers as "<topic>: a field — you skipped it", as the decided reply rule says. No new decision: a skip is not an answer. |
| F2 | yes | conv.template-drafting.x.the-confidentiality-clause-is-copied: "tagged ★ in Clavia's plan (not shown)". |
| F3 | yes | x.the-plan-changed-by-typing: "Clavia's plan (not shown)"; legal-template.start-describing.x.an-nda-and-a-dpa: "with its own research, questions, draft and reply". |
| F4 | yes | conv.template-drafting.r.the-reply-shape: fields are named among what was added, not as a fifth list. |

check.py after the fixes: prd-work/check/round-chat-flow-7.txt, only K72 block 3 (already on main).

## Open findings

None.
