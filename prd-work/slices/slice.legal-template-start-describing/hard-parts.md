---
id: hard-parts.slice.legal-template-start-describing
kind: hard-parts
slice: slice.legal-template-start-describing
change: chg.2026-11-30.legal-template-start-describing
status: draft
---

# Hard parts: slice.legal-template-start-describing

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/start-describing.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.agent-canned | Describe's agent is canned | every reply and question is the front end's stand-in; the real agent must keep the same reply shape and the one-Draft rule | code.1 | fe:clavia/templates/chat/templateChat.ts "CANNED: the real agent reads the ask in New Chat itself" | proof: a real Describe run makes one Draft with the reply's four lists | kept |
| hp.redline-entry-missing | The redline entry is not on a screen | the suggestion belongs to part-1's redline reply, outside Templates' owned files | code.2 | fe:clavia/templates/api/chat.ts "export async function turnItIntoATemplate(" | proof: Turn it into a template runs in that chat | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | hp.agent-canned |
