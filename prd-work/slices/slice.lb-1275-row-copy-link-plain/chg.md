---
id: chg.2026-11-28.lb-1275-row-copy-link-plain
kind: change
title: A Playbooks row's Copy Link copies the link page with nothing after it
slice: slice.lb-1275-row-copy-link-plain
status: open
---

# A Playbooks row's Copy Link copies the link page with nothing after it

## 1. Why
LB-1275 (QA run 2026-11-28): a live row's Copy Link put '?isArtifactPreview=true' after the link page. The fix is in `fe:clavia/playbooks/playbookListRules.ts` and `fe:data/playbookAccess.ts`. No backend change. The rule's words do not change; its code quote follows the code.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | n/a | part-2-playbooks/obj-lb-playbook/00-about.md | kept as written; the code now follows it; why: rule-differs:obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published.extra-query, t.01; its fe source quote now names copyPlaybookLink |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1275-row-copy-link-plain
why: a row's Copy Link copies the link page with nothing after it; the rule's words are kept
decisions: []
added: []
changed: []
removed: []
```
