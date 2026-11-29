---
id: hard-parts.slice.legal-template-extract-build-and-reply
kind: hard-parts
slice: slice.legal-template-extract-build-and-reply
change: chg.2026-11-30.extract-build-and-reply-as-built
status: draft
---

# Hard parts: slice.legal-template-extract-build-and-reply

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | extract-build-and-reply.md and its proofs | read in place, no finder file | 2 |
| code | api/chat.ts buildGroups and makeDraft | read in place, no finder file | 2 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3 | none | 0 |
| scale | none | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.half-done-build | several templates are built in one turn; a lost connection must not make one twice or leave a half set unsaid | in memory the build cannot fail; the real automation can stop between templates | book.1 | fe:clavia/templates/api/chat.ts "throw new TemplateError('already-settled', 'That card was already answered.'" | proof: proof.extract-lost-connection-while-building-makes-one; proof: proof.extract-lost-connection-nothing-made-then-try-again | kept |
| hp.wording-is-canned | the wording should come from the contracts clause by clause, with signatures and envelope ids removed | the front end has no contract text; it writes the type's standard wording | code.1 | fe:clavia/templates/api/chat.ts "const c = compose(g.type, written)" | proof: proof.extract-msas-draft-read-back; out of slice: the Extract agent (owed) | kept |
| hp.reply-follows-the-rule | the reply must name the rule that was really used: the wording answer, the note, or a tie | the note's rule is never stored, so the reply says what most agreed | code.2; book.2 | fe:clavia/templates/api/chat.ts "const how = g.wording && g.wording !== 'What most of them agreed'" | proof: proof.extract-a-note-settles-the-wording; proof: proof.extract-a-tie-goes-to-the-newest | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| a step that fails half way | hp.half-done-build |
| outside services | hp.wording-is-canned |
| what the screen says matches what was done | hp.reply-follows-the-rule |
| stored data shape | does not apply here: the legal_template shape is the foundation's and already decided |
