---
slice: slice.slack-token-messages-under-own-box
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1200
made_at: 2026-11-28T15:00:00Z
status: draft
slice_kind: bug
---

# Today: the Slack token check shows one message, under the wrong box

The code was read on origin/main.

## 1. The ask
> A Legal Admin types two wrong Slack keys. Only the Bot box message shows, and it sits under the User box.

(Atlas LB-1200, from the automated QA run of 2026-11-28, case qa.flow.intake-channels.token-prefix-is-checked.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.deployments.slack-tokens.each-message-under-its-box | rule-differs | screen.deployments.slack-tokens | one message for both boxes, drawn after the User token box |

Seeds: screen.deployments.slack-tokens (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.deployments.slack-tokens | screens/part-9-settings.md | reads | seed: "The bot token should start with xoxb- and The user token should start with xoxp-" | t.01, t.02 |
| feat.intake-channels.scope.four-channels | part-9-settings | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/DeploymentsModal.tsx | main | main | yes | TokenForm: the two token boxes, the check of their starts, and Save tokens |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only one message is chosen: the bot one wins when both tokens are wrong, so the user message never shows. | screen.deployments.slack-tokens | fe:clavia/settings/DeploymentsModal.tsx "const wrong = b && !b.startsWith('xoxb-') ? DEPLOY_TEXT.step3.botWrong : u && !u.startsWith('xoxp-') ? DEPLOY_TEXT.step3.userWrong : ''" | no |
| t.02 | The message is drawn once, after both boxes, so it sits under the User token box whichever box is wrong. | screen.deployments.slack-tokens | fe:clavia/settings/DeploymentsModal.tsx "{showWrong && (" | no |

## 5. Bug class
Code error: the book is right. Each box is now checked on its own; a wrong box shows its own message under its own hint
(role alert, tied to the box with aria-describedby) and is marked aria-invalid. Nothing is sent while either is wrong.
