---
finder: code
slice: slice.playbooks-list-reveal-25
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | ScrollMore is shared by Intake, Repository (list and grouped) and the Repository document switcher. | A change to its default reach would make the server-read lists stop at an empty edge. | fe:clavia/shared/ScrollMore.tsx "export function ScrollMore({" | closed: ScrollMore is not changed; only ListTable's own call passes reach="0px"; the other callers keep 800px (or their own '0px') |
| code.2 | ListTable's reveal is used only by the Playbooks list. | Another list could rely on the 800px look-ahead. | fe:clavia/playbooks/PlaybooksListScreen.tsx "revealBy={25}" | closed: grep of revealBy finds only PlaybooksListScreen |
