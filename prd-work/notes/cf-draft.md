# cf-draft — the four drafting and template pages of feat.chat-drafting-and-templates

Written 2026-12-02 on branch `book/chat-flows-58`, from
`prd-work/pm/request-2026-12-02-chat-flows.md` sections 4 (D1 to D4), 5.2 (flows 22 to 36) and the
principles of section 1 that bear on drafting (2, 3, 5, 15, 16).

Pages written, and nothing else touched:

| page | flows | rules | questions |
|---|---|---|---|
| chat-thread/draft-from-a-template.md | 22 to 26, 30, 31 | 10 (9 decided, 1 conflict) | 5 |
| chat-thread/draft-from-a-file-of-values.md | 27 to 29 | 5 decided | 1 |
| chat-thread/make-a-template.md | 32, 33 | 6 (3 decided, 3 conflict) | 3 |
| chat-thread/translate-a-template.md | 34 to 36 | 5 (4 decided, 1 unknown) | 3 |

No rule has `status: today` on any of the four, and every page carries `ours: no-code-yet`.
All 66 `pm:request-2026-12-02-chat-flows.md` quotes were verified with `grep -F` against her file;
none is unverified.

## 1. For cf-front — the feature page

**Scope rows these pages name as their home feature (K78).** Each page names exactly one:

| page | `feature:` value it names |
|---|---|
| chat-thread.draft-from-a-template | feat.chat-drafting-and-templates.scope.draft-from-a-template |
| chat-thread.draft-from-a-file-of-values | feat.chat-drafting-and-templates.scope.draft-from-a-file-of-values |
| chat-thread.make-a-template | feat.chat-drafting-and-templates.scope.make-a-template |
| chat-thread.translate-a-template | feat.chat-drafting-and-templates.scope.translate-a-template |

Each must exist on `feature-chat-drafting-and-templates.md` as a row marked `in`, or K78 blocks all
four. Two more rows the feature page owes, which no page of mine claims as a home: her flow 31's
covering note (it is chat-turn.draft-an-email's work, offered as a pill) and her principle 15's
citation of every value, which is chat-turn.cite-a-source's.

**Screen controls these pages need, for `screens/part-1-chat.md`.** I edited no screens page. The
existing ids I used in screen-text rows are `screen.question-card`, `screen.question-card.option`,
`screen.bot-turn`, `screen.bot-turn.follow-up` and `screen.canvas`. These are missing and are why
two of her surfaces have no screen-text row of their own:

- **the list card has no screen id at all.** part-1 has `screen.question-card` but nothing for the
  mapping card, and part-3's `screen.template-blanks-card` is another card on another surface. Her
  section 3 and 9.2 card (the two counts, the select-all with no half-ticked state, Mapping
  required, the counting primary disabled at zero) is chat-turn.ask-a-list's, and it needs an id —
  `screen.list-card` and its parts (`.row-tick`, `.select-all`, `.picker`, `.apply`) would match
  the question card's shape. Until it exists, the pairing card's words live in my examples and in
  two `screen.bot-turn` rows.
- **the follow-on pills** are one id today (`screen.bot-turn.follow-up`). Her flows 24, 25, 26, 30
  (Keep this as a template), 32, 33 (Publish for everyone, Open Templates), 22 and 31 (Add this to
  a request, An email to send it with) are distinct pills with distinct effects; if cf-front gives
  them ids, the two rows on draft-from-a-template and make-a-template should point at them.
- **the field panel beside the draft** (her 9.6) has no id either; it is chat-turn.show-a-draft-and-its-fields'.

## 2. The ten main rules per action cap (R39)

`draft-from-a-template` sits at exactly 10 main rules and **was not split**. It fits only because
five things her D1 describes are written once elsewhere and named from the page rather than
repeated: the question card itself (chat-turn.ask-one-question), the list card
(chat-turn.ask-a-list), the work log (chat-turn.show-the-work-log), the gate and the two
confirmations for a channel, a DM or a mailbox (chat-turn.gate-a-source), and the draft with its
field panel and the ink of each source (chat-turn.show-a-draft-and-its-fields). If a reviewer wants
any of those written here too, the page has to split and the field asking
(`r.one-card-per-deal-field`, `r.a-recommendation-ranks-what-we-agreed-first`,
`r.never-invent-a-value`) is the piece to take out as its own action, with its own scope row.

Flows 24, 25, 26 and 30 are not pages: where the template came from is a start, so they are
`started_from`, an example and the file rule. Flow 31 is not a page either: the covering note is
chat-turn.draft-an-email's.

## 3. A new case kind

`chat-thread.make-a-template.k.who-may-use-the-draft`, kind **who-may-use-the-draft**, which
`CASES.md` does not list. `who-may` asks who may do the action; her open decision 16 asks who may
use what the action produced while it is still a draft, which is a different question and the one
her principle 3 turns on. It points at
`q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do`. If the kind is worth every
app, it belongs in `CASES.md` as an action kind asked when the action makes something other people
may use before it is published.

## 4. Where part-3-templates and her new PRD disagree

Four collisions, each written as a `conflict` rule or an open question and none of them smoothed
over. All four are her own PM team's words on both sides, the newer being hers of 2026-12-02, so
whichever way each is answered **the losing rule needs a decision page that keeps the old answer
rather than overwriting it**, exactly as F-2026-12-02-854786 says for the locked file.

1. **A playbook as the source of a template.** `conv.template-drafting.r.never-uses-playbooks`
   (decided, from her templates request of 2026-11-26) says no playbook is a source, an option on a
   card, the basis of a recommendation or a reason in a reply, and no playbook is linked to a
   template. Her flow 33 tags a playbook and asks for a template from it, and her D3 makes a
   playbook the second-strongest source there is, with the fallback kept beside each clause as an
   alternative. → `chat-thread.make-a-template.r.a-playbook-can-be-the-source` is `conflict`;
   `q.chat-thread-make-a-template-may-a-playbook-be-the-source`, two-way, level main.
   **Not a collision, and written as such:** D1's read against our own ladder, and the ladder as the
   second-strongest recommendation for a field, are about a document being drafted, not about
   making or changing a template, which is all the conv page covers.
2. **Two cards for one job: what becomes a field.** part-3 has the blanks card, whose rows are
   values and whose split is by value group, group A ticked and group B unticked
   (`conv.template-drafting.r.what-becomes-a-field-is-decided-by-group`,
   `conv.template-drafting.r.a-blanks-card-row`). Her D3 card's rows are passages, each read as one
   of four things — fixed text, a field, an alternative, left out — and an alternative and left out
   have no home in the blanks card at all. → two `conflict` rules
   (`r.what-becomes-a-field-is-agreed-on-one-card`, `r.each-reading-has-its-own-effect`) and
   `q.chat-thread-make-a-template-what-becomes-a-field-card`, two-way, level main. The question asks
   whether the Templates part's own card changes too, because that is not mine to decide.
3. **A draft template that other people may use.** `conv.template-drafting.r.only-published-templates-are-read`
   (decided) says Clavia reads only published templates and never a draft, even one the person can
   see. Her principle 3 and D3 say a template made in a chat is usable by its maker and by anyone
   the chat is shared with as an editor or contributor. Her open decision 16 is the one-way door
   about exactly that. → no rule settles it:
   `chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes` is `decided` on
   the plain sentence (a draft, usable by its maker, until a person presses Publish for everyone)
   and names no question, so K51 holds; the door is
   `q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do`, `door: one-way`,
   `default_if_no_answer: wait`, level main, with her own recommendation written out and the
   part-3 rule and today's chat sharing grant (`chat-thread.r.only-the-starter-may-read-it`,
   `dec.2026-11-27.a-templates-people-read-its-conversation`) named in the ask.
4. **What a translation becomes as a record.** `conv.template-drafting.r.what-makes-separate-templates`
   and `conv.template-drafting.r.how-the-language-is-set` would make a translated template its own
   template of ours, in the Templates list for other people to draft from — a document her own rule
   says is not for signing. → `q.chat-thread-translate-a-template-what-the-translation-becomes`,
   one-way, default `wait`, recommended the conservative answer (a document beside the conversation
   that becomes one of ours only when a person presses something).

**Where part-3 is simply named and this page stops** (constraint 13, no fact written twice): what
Upload does with a file that is not a contract template, does not match its name, cannot be opened
or is password protected (`legal-template.upload-sort-out-other-files`); a template's name, type,
language, jurisdiction and placeholder style; publishing, sharing, versioning and cloning; that
Clavia never publishes or manages a template
(`conv.template-drafting.r.never-publishes-or-manages-a-template`); that a template never keeps a
deal's own values and that an unknown value stays a blank
(`conv.template-drafting.r.never-keeps-deal-values`,
`conv.template-drafting.r.unknown-values-stay-blanks`).

## 5. Two more disagreements, these with decisions of 2026-11-30 rather than with part-3

5. **What may fill a field of a chat's draft.**
   `dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation` records Hitansh
   Chandra's answer that Clavia fills only what the person states in the chat or what an attached
   precedent says, never a guess, leaving the rest as bracketed names. Her D1 adds the repository:
   a field that is on file is filled from the record and said, never asked. → the central rule
   `chat-thread.draft-from-a-template.r.three-kinds-of-field` is `conflict`, with
   `q.chat-thread-draft-from-a-template-what-fills-a-field`, two-way, level main, her PRD
   recommended. Both sides agree nothing is guessed, which is why `r.never-invent-a-value` stays
   `decided`.
6. **May a chat's draft be filed on a request.** The same decision, a **one-way door**, says the
   chat's draft is linked to no request and is not put in the Repository, and that no save to the
   Repository is offered. Her follow-on pill Add this to a request files a draft on a request as the
   next version, offered and never automatic. →
   `q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request`, one-way, default
   `wait`, level main. It blocks `r.nothing-is-sent-and-nothing-is-signed`, which is otherwise
   `decided` on the part nobody disputes (nothing is written until a person presses something).

## 6. Her section 7 on my ground, written as targets and not as rules

- **Flow 23's 30-card run with no pager** and the suggestions lifted from the wrong clause (her
  list: Customer entity type and Customer address both given the sentence about the lawfulness of
  data, Renewal price increase cap given the renewal-term paragraph, General liability insurance
  given the liability-cap paragraph, Security incident notice, Data return window and Data breach
  super-cap all given the same data-processing sentence) are written under
  `r.one-card-per-deal-field` as the target it misses, in her own words naming them defects. Her
  open decision 10 is `q.chat-thread-draft-from-a-template-long-field-runs`, two-way, level main,
  her recommendation (a list card past about six fields, or only the fields the template marks
  required) recommended. No rule says the product asks thirty cards.
- **The prototype translating only some clauses** is not a defect but a fact about the demo's data,
  so `r.a-clause-it-cannot-translate-is-reported` is `unknown` with
  `q.chat-thread-translate-a-template-a-clause-it-cannot-translate`, the prototype's way
  recommended. Her hard line — not a legal equivalent, for reading and not for signing, read by a
  qualified lawyer against the English before it goes out — is a separate rule and is `decided`.
- Sample names, counts and clauses are in examples only. No rule says 7 fields, 5 of 7, 30 cards,
  13 passages, 21 passages, 9 values, Northwind, Birch Labs, Apex Analytics or Kestrel. The two
  counted lines that reach a screen-text row (5 of 7, and the values card's two counts) say in
  their `what really happens` cell that the numbers are the run's own.

## 7. Ids I needed and did not find

- `feat.chat-drafting-and-templates` and its four scope rows (section 1 above) — cf-front's.
- No screen id for the list card, the follow-on pills one by one, or the field panel (section 1).
- **No kind for a translation.** `kinds-chat-job.md` has `kind.chat-job.draft-from-a-template` and
  `kind.chat-job.template-from-precedents`, which draft-from-a-template and make-a-template name,
  and nothing for translating a template or for drafting from a file of values. I named no kind that
  does not exist. Whoever owns that kinds list owes two rows, each naming the action it calls.
  `kind.chat-job.draft-from-a-template`'s `calls actions` cell still says no action is written for it
  yet, and `kind.chat-job.template-from-precedents` names only part-3's actions: both cells need my
  action ids.
- `q.chat-thread-who-may-run-a-job` and `q.chat-thread-a-job-checks-who-may-on-the-server` exist on
  `chat-thread/00-about.md` and all four pages' `k.who-may` and `k.server-check` point at them, as
  the sibling job pages do. **Her PRD says nothing about who may draft or who may make a template**,
  so no page of mine asserts an audience beyond what is already decided: the two drafting pages name
  `actor.requester` as well as the two legal actors, because
  `dec.2026-11-30.the-main-chat-may-draft-from-a-published-template` says the job is not Legal
  roles only; make-a-template and translate-a-template stay with the two legal actors. This is the
  brother list of F-2026-12-01-975967, and a PM answer on who may make and translate a template in
  chat is still owed.
- `chat-turn.show-a-draft-and-its-fields`, `chat-turn.cite-a-source` and
  `chat-turn.offer-follow-on-actions` were not on disk when I wrote; they are rows of this change
  note, so I named them in prose only, never as a rule source or a case answer.
- **Journeys (J9).** None of the four actions runs in `journeys.md` yet. The journey writer owes at
  least: a drafting journey (no template named, a field left blank, the hand-over, the ladder read),
  a values journey (a hedged sentence from an email), a template-making journey (three signed
  agreements, one row changed, the draft left unpublished) and a translation journey.
- **Proofs (R01).** Every `decided` rule on these four pages is unproved; write-proofs owes rows for
  22 of them. The `conflict` and `unknown` rules are skipped until their questions are answered.
