---
slice: slice.screen-artifact-blocked
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build step (LB-1254)
made_at: 2026-11-29T17:20:00Z
status: draft
slice_kind: bug
---

# Today: the blocked page's words and its button

## 1. The ask

> LB-1254, decided by engineering (Harshal Kotti) 2026-11-29, option A: the no access page button
> reads Back to Playbooks. The line under the title reads: You do not have access to this list of
> rules. Ask its owner to share it.

| gap id | kind | book id | code does |
|---|---|---|---|
| none | the decision sets the words; the one gap row for this slice is dropped because the book's own row said the same words as the code | screen.artifact-blocked.back | the button says "Back to artifacts", and the access line still says "Sorry, you can't access this artifact…" |

Seeds given to find_touched.py: screen.artifact-blocked, screen.artifact-blocked.back.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| screen.artifact-blocked | screens/part-2-playbooks.md | reads | seed: the screen the decision names | t.01 |
| screen.artifact-blocked.back | screens/part-2-playbooks.md | reads | seed: the control row whose words the decision sets | t.02 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/ArtifactBlocked.tsx | n/a | n/a | yes | the blocked page: its two kinds' words in COPY and the one button both kinds draw |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The access page's title is "You need access to this artifact" and its line is "Sorry, you can't access this artifact…". | screen.artifact-blocked | fe:clavia/playbooks/ArtifactBlocked.tsx "export default function ArtifactBlocked" | no |
| t.02 | The one button both kinds draw says "Back to artifacts" and goes to the Playbooks list. | screen.artifact-blocked.back | fe:clavia/playbooks/ArtifactBlocked.tsx "onClick={onBack ?? (() => navigate('/playbooks'))}>" | no |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | the page reads no stored record and its button navigates; no json path in touched.json | 0 |
| used-by | grep -rn "ArtifactBlocked" app/src found its three callers (PlaybookArtifact, PlaybookChatGate, PlaybookDetailsPage) | 0 |
| history | the page writes no history row | 0 |
| timer | the page sets no timer | 0 |
| shared-code | the one component serves both kinds and all three callers | 1 |
| copy | the words are in one COPY constant, not stored or copied elsewhere | 0 |

### Found

| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the access kind's words | the broken kind's words | `COPY` in the same file | the line and the button are shared by both kinds and by three callers, so a wording change reaches all of them | screen.artifact-blocked | fe:clavia/playbooks/ArtifactBlocked.tsx "const COPY = {" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.artifact-blocked | the no-access page's words are "You need access to this artifact" and "You do not have access to this list of rules. Ask its owner to share it." | the access line still says "Sorry, you can't access this artifact…" | wrong-fact |
| d.02 | t.02 | screen.artifact-blocked.back | the control row reads "Back to Playbooks" | the button says "Back to artifacts" | wrong-fact |

## 7. Already true?

Answer: no
- t.01 and t.02: the code still carries the old words and the old button label, so the change is not in place.

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none: the decision settles both words and the button's destination, and the change touches no stored data, permission or person part way through | no | t.01 |
