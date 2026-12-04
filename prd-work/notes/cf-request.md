# cf-request notes — the five request flows (38 to 42)

Pages written, all five of mine and nothing else:

- `prd/part-1-chat/chat-thread/say-where-a-request-stands.md` (flow 38)
- `prd/part-1-chat/chat-thread/update-a-request-from-chat.md` (flow 39)
- `prd/part-1-chat/chat-thread/plan-my-day.md` (flow 40)
- `prd/part-1-chat/chat-thread/help-me-negotiate.md` (flow 41)
- `prd/part-1-chat/chat-thread/summarise-every-open-request.md` (flow 42)

Flow 37 is not here. It is a start row on `redline-against-a-playbook`, cf-redline's.

## 1. For cf-front — feature scope rows I name

Each page names one home feature in its front matter. `feature-chat-from-a-request.md` needs these
five rows in its "2. In and out" table, each marked `in`, with exactly these ids:

| id | what the row is for |
|---|---|
| feat.chat-from-a-request.scope.status | flow 38, where a request stands |
| feat.chat-from-a-request.scope.update | flow 39, the one card shown before a write |
| feat.chat-from-a-request.scope.the-day | flow 40, the day by what goes wrong today |
| feat.chat-from-a-request.scope.negotiation-help | flow 41, points and what each rests on |
| feat.chat-from-a-request.scope.open-requests-summary | flow 42, every open request in four states |

Flow 37 needs a sixth row of its own on the same feature page (cf-redline's action is homed
elsewhere, but her section 5.3 counts six flows in this group): suggest
`feat.chat-from-a-request.scope.redline-from-a-ticket`, marked `in` or `out` as cf-redline and
cf-front agree. I did not write it and no page of mine names it.

Her section W's spine sentence belongs on that feature page, not on my pages:
`pm:request-2026-12-02-chat-flows.md "read the record, say what it holds, and never write to it without a press"`.
I quote it on three of my five pages for the rule that each one writes nothing, which is a different
sentence each time; if cf-front writes the spine as a feature-page rule, K42 may want my three
trimmed. Flag it to the integrator rather than to me.

## 2. For cf-front — screen controls these pages need

No page of mine edits `prd/screens/`. Two controls I name and could not cite by id:

1. **The question card's option row.** Flow 39's write is started by pressing an option on the
   question card of `chat-turn.ask-one-question`. I left it out of `started_from` rather than invent
   an id (K44). It needs a control row on `screens/part-1-chat.md`, something like
   `screen.chat-question-card.option-row`, whose action cell names
   `chat-thread.update-a-request-from-chat` among the actions a pressed option can run. Once it
   exists, add it to that page's `started_from` and to the two screen text rows, which currently
   name the card in prose.
2. **The follow-on pill.** Three of my pages end in a pill (As a document, As a dashboard, An email
   to send it with). They are rows of `chat-turn.offer-follow-on-actions`'s surface. My screen text
   row on flow 42's pill names the pill in prose for the same reason.

## 3. For cf-asks — what I lean on and did not write

- `chat-turn.gate-a-source`: two of my pages (38, 40) have a rule that a source behind a connector is
  gated **and then named among what it did not read**. The gating half is yours; I name your page and
  stop. The naming half is her principle 16 and is mine.
- `chat-turn.ask-one-question`: flow 39's card. I write what the card must say and show; the card's
  parts, keys, pager and receipt are yours.
- `chat-turn.offer-follow-on-actions`: I write which pill each flow offers and that it is pressed;
  that nothing is offered the brain cannot carry out here is yours.
- `chat-turn.cite-a-source`: I do not restate the chip. Flow 38's rule says only which source said
  what, which is her own W sentence.
- `kinds-asking-mode.md`: I name no mode id, because I could not know your slugs. Flow 39's card is
  her "One at a time" mode and flows 38, 40, 41 and 42 ask nothing at all. If you want each question
  rule to name its mode, the only rule of mine that needs one is
  `chat-thread.update-a-request-from-chat.r.the-change-is-shown-before-it-is-written`.

## 4. Rules by status

| page | decided | unknown | conflict | main rules |
|---|---|---|---|---|
| say-where-a-request-stands | 8 | 1 | 0 | 9 |
| update-a-request-from-chat | 6 | 4 | 0 | 8 (two marked `level: edge`) |
| plan-my-day | 6 | 1 | 0 | 7 |
| help-me-negotiate | 8 | 1 | 0 | 9 |
| summarise-every-open-request | 5 | 1 | 1 | 7 |

No rule on any of the five has status `today`. Every page carries `ours: no-code-yet`, so K75 holds
me to that and INV1 skips the five (the inventory has none of these actions). None of my pages was
split: all five came in under the ten-main-rule ceiling as written, so R39 is not reached and nothing
needed moving.

## 5. Quotes

Every `pm:` quote on the five pages was checked with `grep -F` against
`prd-work/pm/request-2026-12-02-chat-flows.md` before it was written down: 39 distinct quotes, all
found, none holding a double quote or a backtick. Two quotes come from older PM files already used in
the book and verified there: `pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"`.

I could not verify any quote and then keep it. Nothing on the five pages quotes the prototype
(`proto:`), a frame or code.

## 6. Where her new PRD and part-4-requests disagree

These are facts for the integrator and for her, not rules I wrote.

1. **One card, three changes, three runs.** Her flow 39 card changes three fields on one press.
   part-4's `legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other`
   changes **one named field per run**. So one press is three runs, and a refusal on the second
   leaves the request half changed. Neither her PRD nor part-4 says what the person then sees. That
   is `q.chat-thread-update-a-request-from-chat-one-press-and-three-writes`, and it is why I put
   `part-done` and `call-fails` rows on that page although no check asks them.
2. **Assigning from the chat.** Her flow 39 instruction assigns a request to a named person.
   part-4's `legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins`
   lets only a legal admin assign, and only the assignee or a legal admin move the status or the due
   date. Her PRD says nothing about who may press the card. My `who_may` is `[actor.lawyer,
   actor.legal-admin]` and the page points at part-4's rule for both the who-may and the
   server-check cases, so the chat cannot be a wider door than the request page. If she means any
   lawyer to be able to assign from the chat, part-4's rule is what changes, not mine.
3. **Four states against eight statuses.** Her flow 42 groups open requests into "four states".
   part-4's store declares eight (`legal-request.s.draft` to `legal-request.s.cancelled`). The four
   are not named anywhere in her PRD. `q.chat-thread-summarise-every-open-request-which-four-states`
   asks her, with a mapping of the eight onto four recommended. Until it is answered the book has two
   vocabularies for one record's state.
4. **The requester-view limit.** part-4 already holds that in Slack, Teams and mail Clavia says about
   a request only what its requester view shows
   (`legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request`), and points
   a person at Clavia for anything more. Her flow 38 is the same answer in the chat, where that
   limit has never been settled. `q.chat-thread-say-where-a-request-stands-the-requester-view-limit`.
5. **A status answer that already exists in another surface.** `legal-request.answer-update-ask` is
   part-4's status answer for Slack, Teams and mail, with its own cap of ten rows and its own
   sorting. Her flows 38 and 42 are the same job in the chat. I wrote no rule that repeats one of
   theirs, and both read-cap questions name their cap as the other option. If the integrator would
   rather have one rule serving both surfaces, that is a part-4 change and not mine.
6. **"Wherever the user is an admin" (flow 40).** Her words read two ways, and the wider reading
   contradicts the book's standing answer for the same places,
   `chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read`
   (under `dec.2026-11-01.teams-and-roles-decide-visibility`). It is a one-way door,
   `q.chat-thread-plan-my-day-wherever-the-user-is-an-admin`, default `wait`.
7. **An offered note that sends it (flow 42).** Her section W and her section 6 contradict each other
   inside one document, which is why that rule is the only `conflict` I wrote.

## 7. Ids I needed and did not find

- `feat.chat-from-a-request.scope.*` — the five rows above. cf-front writes them; nothing exists yet.
- A control id for the question card's option row, and for a follow-on pill. Section 2 above.
- A thing page for a signed agreement. Flow 41 reads what we have signed, and part-7-contracts is not
  written (`legal-request.l.contract` says so itself). `reads:` on help-me-negotiate therefore lists
  `legal-request` and `obj-lb-playbook` only, and the page names part-6-vault in prose.
- No asking-mode id, by choice. Section 3 above.

## 8. One case kind I added

`who-receives` on `chat-thread.summarise-every-open-request.k.who-receives`. CASES.md lists it as a
kind a writer adds when an action sends to a person, and no check asks it. Today the answer is that
nothing is sent and the note carries no recipient. If her answer to
`q.chat-thread-summarise-every-open-request-does-the-note-send` is that it sends, that row needs a
rule whose decision has `door: one-way`, and K84 then holds it to a person.
