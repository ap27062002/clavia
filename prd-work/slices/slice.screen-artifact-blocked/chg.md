---
id: chg.2026-11-29.screen-artifact-blocked-words
kind: change
title: The blocked page's words and its button, as the decision sets them
slice: slice.screen-artifact-blocked
status: open
---

# The blocked page's words and its button, as the decision sets them

## 1. Why

LB-1254, decided by engineering (Harshal Kotti) on 2026-11-29: the no-access page's line reads "You
do not have access to this list of rules. Ask its owner to share it." and its button reads "Back to
Playbooks". The book's screen row and control row already carry those words; the code is brought to
them. No row's words change in this change note.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.artifact-blocked | changed | screens/part-2-playbooks.md | the screen's words are the decision's: the access line names the list of rules and its owner; why: d.01 |
| screen.artifact-blocked.back | changed | screens/part-2-playbooks.md | the control's words are "Back to Playbooks"; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.screen-artifact-blocked-words
why: LB-1254 decided by engineering on 2026-11-29 that the no-access page's line names the list of rules and its owner, and its button reads Back to Playbooks
decisions: []
added: []
changed: [screen.artifact-blocked, screen.artifact-blocked.back]
removed: []
```

### screens/part-2-playbooks.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.artifact-blocked | No access, or broken link | in place of a playbook, on its address, its chat or its link page | fe:clavia/playbooks/ArtifactBlocked.tsx "export default function ArtifactBlocked({ kind, onBack }: { kind: BlockedKind; onBack?: () => void }) {" |

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.artifact-blocked.back | Back to Playbooks | under the no-access or broken-link words | no action: goes to the Playbooks list | actor.lawyer, actor.legal-admin, actor.requester, actor.link-guesser | fe:clavia/playbooks/ArtifactBlocked.tsx "onClick={onBack ?? (() => navigate('/playbooks'))}>" |
