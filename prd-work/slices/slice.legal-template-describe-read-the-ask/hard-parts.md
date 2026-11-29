---
id: hard-parts.slice.legal-template-describe-read-the-ask
kind: hard-parts
slice: slice.legal-template-describe-read-the-ask
change: chg.2026-11-30.legal-template-describe-read-the-ask
status: draft
---

# Hard parts: slice.legal-template-describe-read-the-ask

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action | n/a: read inline | 0 |
| code | app/src/clavia/templates/api/chat.ts, chatLibrary.ts, chat/* | n/a: read inline | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ part-3-templates | n/a: read inline | 0 |
| scale | read limits in the code: none in this slice (in memory) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.canned-reading | The kind, language and jurisdiction are read with word lists | the book asks for a model reading (no fixed list); a word list is right for the demo and wrong for real asks | code.1 | fe:clavia/templates/api/chatLibrary.ts "return TYPE_WORDS.find(([re]) => re.test(words))?.[1]" | proof: proof.describe-a-mutual-nda-from-the-create-page re-run against the real agent | kept |
| hp.language-not-drafted | A language ask sets Language but the wording stays English | translating needs the real agent; the canned compose has English text only | code.2 | fe:clavia/templates/api/chat.ts "const c = compose(d.type, written)" | proof: proof.describe-a-mutual-nda-in-german (owed to the backend task) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.canned-reading, hp.language-not-drafted |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
