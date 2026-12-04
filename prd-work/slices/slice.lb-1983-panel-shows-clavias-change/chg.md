---
id: chg.2026-12-02.lb-1983-panel-shows-clavias-change
kind: change
title: The template beside the chat shows Clavia's change when the reply ends
slice: slice.lb-1983-panel-shows-clavias-change
status: open
skill_version: git:082da3a2b files:d57ff6c2
---

# The template beside the chat shows Clavia's change when the reply ends

## 1. Why
Atlas LB-1983 (UI part): after Clavia edits a template from its chat, the template beside the chat keeps the old
wording until the window gets focus or the 20 s timer reads it again. The backend clause fix, which saves the change
as a new version, is merged and live. The rule
legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change is decided and kept word for word;
the code follows it: when a reply ends with a template beside the chat, the page reads its wording and its reads again
at once, comes back to the latest draft, and lights the paragraphs whose words changed, the first one in view. A
paragraph the person is still typing keeps their words. No stored field changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | changed | part-3-templates/legal-template/edit-with-chat-land-the-change.md | target text kept; the code must follow it: the page beside the chat reads Clavia's change when the reply ends, back on the latest draft, with the changed paragraphs lit and the first in view; why: d.01, d.02, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1983-panel-shows-clavias-change
why: the template beside the chat showed Clavia's change only on focus or the 20 s timer, with nothing lit; the decided rule is kept and the code follows it
decisions: []
added: []
changed: [legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change]
removed: []
```

### part-3-templates/legal-template/edit-with-chat-land-the-change.md, 2. Rules

#### legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change · The template beside the chat shows the change, saved as a new version
**When** Clavia has made a change, **the system shall** save it as a new version marked as made by Clavia, not in use (legal-template-version.r.each-clavia-change-saves-a-version), bring the template beside the chat back to its latest draft (if an older version was on show), highlight the place that changed and scroll it into view.
