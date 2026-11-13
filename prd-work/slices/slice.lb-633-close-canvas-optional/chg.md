---
id: chg.2026-11-13.lb-633-close-canvas-optional
kind: change
title: The app builds where the SDK patch is not applied
slice: slice.lb-633-close-canvas-optional
status: open
skill_version: git:53349cbd files:437bcb17
---

# The app builds where the SDK patch is not applied

## 1. Why
QA's publish failed to build. The book is right; the code depended on a patched SDK type. No book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | target text kept; the code must follow it, and build; why: rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.publish-build-fails, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-633-close-canvas-optional
why: the code follows obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays and builds without the SDK patch
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md, 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays · In a chat about a request, the agent's playbook is brought in and the chat stays beside its request
**When** a reply in Submit with AI or in a request's Ask Clavia chat ends with a playbook the agent built, **the system shall** bring it into ours (a first import makes a new draft; a later change of the agent's, asked for in this chat and newer than our last save, updates the same playbook), close the copilot's own canvas on the agent's copy, keep the conversation where it is beside its request, and say in a toast that the playbook is saved in Playbooks, with Open; **when** a person clicks that reply's playbook card, **the system shall** move the conversation onto that playbook's chat, with the playbook beside it and its Publish.
