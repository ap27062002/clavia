---
id: chg.2026-11-29.lb-1261-url-copy-failure-words
kind: change
title: A copy in the Publish dialog's URL row says "Could not reach the clipboard." when the write is refused
slice: slice.lb-1261-url-copy-failure-words
status: open
---

# A copy in the Publish dialog's URL row says "Could not reach the clipboard." when the write is refused

## 1. Why
LB-1261 (QA run 2026-11-28, case qa.ui.playbooks-publish.url-clipboard-fails): the Publish dialog's
URL row reports nothing when the browser refuses the clipboard write, while the Share dialog's own
Copy Link says "Could not reach the clipboard." Engineering decided on 2026-11-29 (Harshal Kotti,
option A): the row says the same words, and the tick still marks only a copy that landed. The fix is
in `fe:clavia/playbooks/PublishPlaybookDialog.tsx`; no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.url-field.copied-copy-link | changed | screens/part-2-playbooks.md | the row's copy now says "Could not reach the clipboard." on a refused write and leaves the icon on Copy link; why: t.01, d.01, dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1261-url-copy-failure-words
why: a copy in the Publish dialog's URL row says the Share dialog's own words when the clipboard write is refused
decisions: [dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard]
added: []
changed: [screen.url-field.copied-copy-link]
removed: []
```

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.url-field.copied-copy-link | the copy icon, held back until the first publish; tipped Copy link, then Copied once pressed | the end of the Playbook URL row | no action: puts the playbook's link on the clipboard and writes nothing; a refused write says "Could not reach the clipboard." and leaves the icon on Copy link (dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard) | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "aria-label={copied ? 'Copied' : 'Copy link'} data-copied={copied \|\| undefined} disabled={!copyName} onClick={() => void copy()}>" |
