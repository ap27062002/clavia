# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/saumyapandey/legal-brain/.claude/worktrees/intake-channels-actions/prd`
- As-built book: `none`
- Inventory: `/Users/saumyapandey/legal-brain/.claude/worktrees/intake-channels-actions/prd-work/inventory.json`
- Made: 2026-11-19T15:32:24Z

**1 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 1 |

| kind | rows |
|---|---|
| missing-action | 1 |

| slice | rows |
|---|---|
| slice.legal-intake-settings-let-a-channel-caller-create | 1 |

| part | rows |
|---|---|
| part-9-settings | 1 |

## Confirmed: normal (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:legal-intake-settings.let-a-channel-caller-create | missing-action | legal-intake-settings.let-a-channel-caller-create | Let a channel make a request though it is not a signed-in person. Not built yet (`ours: no-code-yet`). A request raised from Slack, Teams or a mailbox is made by the one create run, `Legal Intake \| Create Request`, called as the channel. Today the wrapper in front of that run lets a call through only when a person is signed in (`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json "boolean signedIn = hasId \|\| email"`), so it would refuse every channel call. This piece lets a real channel call through and keeps the sender it names. A browser that only says it is Slack must not get through. How the run tells the two apart is a one-way question for engineering. Started from: nothing named. | The wrapper the app calls before Legal Intake \| Create Request lets a call through only when a person is signed in, so a call from a channel, which is no signed-in person, is refused and nothing is made. No saved automation calls the create run as the channel. | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json "boolean signedIn = hasId \|\| email" | slice.legal-intake-settings-let-a-channel-caller-create |
