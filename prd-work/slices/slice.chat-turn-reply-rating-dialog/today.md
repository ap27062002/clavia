---
slice: slice.chat-turn-reply-rating-dialog
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb911
made_at: 2026-11-17T11:30:00Z
status: draft
slice_kind: bug
---

# Today: the dialog that rates a reply draws its fields with no border, and its reason list opens off to the left

The code was read on origin/main (7d1cf1e2), with `@unifyapps/app-builder-sdk` as main pins it, and checked live
on the QA app and on a local server pointed at QA.

## 1. The ask
> whenever I click on bad response or good response, first of all the modal opening is too slow. Also, the
> modal that opens does not have proper styling like borders and all, and also the submit button is not
> working properly for negative feedback.

(Harshal, in a session on 2026-11-17, on a playbook chat on QA. Filed as Atlas LB-911.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-turn.f.text.reply-rating-dialog | rule-differs | chat-turn.f.text | the rating dialog's fields have no border, and its reason list opens cut off at the chat's left edge |

Seeds: chat-turn.f.text (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-turn.f.text | part-1-chat/chat-turn/00-about.md | reads | seed; the answer the actions sit under; no row says how a reply is rated | t.01, t.02, t.03 |
| feat.chat-flows.scope.one-surface | part-1-chat/feature-chat-flows.md | reads | the gap row's home feature: the one chat surface the playbook and request flows run in, where the copilot draws the turn and its actions | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | main | main | yes | turns on copy, like and dislike under each reply (`PLAYBOOK_ADDONS`) |
| fe:clavia/assistant/AssistantScreen.tsx | main | main | yes | the request chat turns on the same actions (`CLAVIA_REPLY_ACTIONS`) |
| fe:clavia/clavia.css | main | main | yes | restyles the copilot's own feedback dialog inside `.cv-copilot`; sets only `border-color` on `.MuiSelect-root`, `.MuiTextarea-root`, `.MuiInput-root` |
| sdk:dist/Copilot (FeedbackModal import) | main | main | yes | the dialog loads lazily on the first click, then fetches `CopilotFeedbackSchema` |
| sdk:dist/copilot.css | main | main | yes | `.ua-variables *` resets `border-width: 0`, which wins over `.MuiTextarea-root { border: 1px solid }` |

## 4. What the code does now
- t.01: the details box has `border: 0px` (computed), so it draws with no edge; the reason picker is a
  `.MuiAutocomplete-root`, which our rule does not name, so it shows only a faint outline.
- t.02: the reason list is portaled into `.cv-copilot`, inside the 396 px chat column (`.view` is
  `overflow: auto`, `.cv-copilot` has an inline `overflow: hidden`); the popper keeps it inside that column, so it
  opens at x = column left, half cut off, away from its field. Picking a reason is hard, and Bad response needs one
  before Submit does anything.
- t.03: with a reason picked, Submit saves (`saveFeedback`, 200), the dialog closes, "Thanks for the feedback!"
  shows and the icon fills. Copy writes the reply's words (plain and HTML) to the clipboard.

- t.04 (follow-up, after #766): the list is first inserted with the popper's placeholder style (`position: fixed; top: 0; left: 0`) and only then moved under its field; on a slower page a frame paints in between, so the list flashes at the top. It is now hidden until the popper sets `data-popper-placement`.

## 5. Not in this slice
- The first open waits about 0.65 s: the SDK loads its form code on the first click, then fetches the schema.
  Needs an SDK change.
- The platform's save automation sends back no categories for a Good response
  (`positiveFeedbackCategories` is sent); a backend owner must check it is stored.
