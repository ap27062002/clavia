---
slice: slice.lb-1261-url-copy-failure-words
kind: bugs
---

# Bugs: slice.lb-1261-url-copy-failure-words

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.url-copy-failure-says-nothing | S1 | The Publish dialog's URL row reported nothing when the browser refused the clipboard write: the icon stayed on Copy link and no line, alert or toast mentioned the clipboard, where the Share dialog's own Copy Link says "Could not reach the clipboard." (LB-1261, caught by the automated QA run of 2026-11-28, case qa.ui.playbooks-publish.url-clipboard-fails) | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (await copyPlaybookLink(copyName, () => {})) setCopied(true)" | code | book is right: screen.url-field.copied-copy-link | n/a | n/a |
