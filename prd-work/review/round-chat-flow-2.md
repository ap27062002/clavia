# Review round 2: templates chat flow, no plan (branch prd/templates-chat-flow-no-plan)

Fresh reviewer, read-only. Read `git diff origin/main...HEAD -- prd` (generated/ and answers/ ignored), the 3 Dec request, round 1 and the fix round.

## 1. Round-1 findings now

| # | status | evidence |
|---|---|---|
| F1 Extract reply has no lists | fixed | extract-build-and-reply.r.the-reply-of-extract now gives the opening sentence, then Built from your answers, Added beyond your answers, Left out and Please check. t.built, t.built-several, x.four-msas and Ben's journey step 8 all carry the lists. |
| F2 add-a-clause has no lists | fixed | r.ask-add-a-clause, t.added-a-clause and x.add-a-non-solicitation-clause show "Built from your answers: How long: 12 months" and Added beyond your answers with sources. Translate also has the lists. |
| F3 fifth label, Extract opening | fixed | No live page outside changes/ and decisions/ has "Sections left out". Contracts and sections share Left out, tagged "(contract)" or "(section)". The opening has counts and what the template is. |
| F4 user story "show me its plan" | fixed | feature-template-describe.md line 16: "ask me only the real decisions, draft it and tell me what went into it". |
| F5 "its plan also shows" | fixed | start-extracting.r.runs-all-six-steps-with-contract-counts: "its plan also counts … shown in the reply after drafting". |
| F6 stale quote on settles-every-point | fixed | The rule cites the 3 Dec quote "The reply after drafting is the one place the plan's lists appear …". The 26 Nov "plan message" part is gone. The same kind of fault remains on other rows (new F5 below). |
| F7 tables widened, "may" | fixed | r.no-new-tables: a basis, a template file uploaded in Upload, or the template being edited. Extract's signed contracts give numbered lists, and "each deal value in a kept table becomes a field". New x.a-table-in-a-signed-contract-becomes-a-list and x.asked-to-add-a-table. Two of these readings are open to question (new F3). |
| F8 check asks Upload for lists | fixed | kind.template-check.plan-and-decisions applies the list clause only to "the flows that make a plan (Describe, Extract, an Edit with Chat change of scope)". |
| F9 t.drafted has no "what it is" | fixed | t.drafted reads "Your <name> is ready: N sections and M fields. It is <what it is>. …". |
| F10 count line, total cap | fixed in the text, new questions raised | The rules now carry "Four of six questions before I draft it. Two more come next." and "no cap on how many questions there are in all". See new F1 and F2. |
| F11 dropped section in two lists | fixed | r.the-draft-matches-the-plan: "Liability cap section — your answer: no cap" goes under Left out, and "Liability cap: no cap" under Built from your answers. |
| F12 bookkeeping | fixed | A script compared each of the 70 `changed` ids in the change note between origin/main and HEAD. Every one differs, and none is missing. The rebuilt row table includes t.counts-before-questions. |
| F13 journey step 8 | fixed | Same as before. Ben's step 8 now also uses the new labels. |
| F14 K72 | confirmed pre-existing | It is the only blocking count on this run (section 3). |

**Counts:** 13 fixed (F1–F9, F11–F14). 1 fixed in the text but raising new questions (F10).

## 2. New findings

Sample read in full: every change-note row in extract-build-and-reply, extract-check-the-contracts, extract-group-and-ask, start-reworking-with-chat and kinds-template-check. The change note names no edit-with-chat-* row. I also read the conventions rules those rows point to: the-reply-after-drafting, the-draft-matches-the-plan, the-plan-is-made-but-not-shown, no-new-tables, answers-are-drafted-as-picked, says-how-many-questions-first and never-drafts-until-the-ask-is-clear.

(a) Lists left out or old labels: none in the sample. Every reply rule and text row in it uses the four labels. (b) Wording that posts or shows a plan: none in the sample, apart from new F6. (d) Quotes not word for word: none. All 3 Dec quotes in the book appear exactly in the request file. That is 16 quotes from "His words" and 34 from "The plain reading", none missing.

### F1: "No cap on the total" rests on the writer's reading, against the PM's literal words. Blocking: yes (needs a PM question)
- **Pages:** conventions/template-drafting.md, r.never-drafts-until-the-ask-is-clear. part-3-templates/legal-template/describe-ask-the-questions.md, r.the-four-that-change-the-wording-most.
- **Evidence:** Both rules are `decided` and say "with no cap on how many questions there are in all".
- describe-ask-the-questions cites `pm:request-2026-12-03… "There is no cap on the total."` That sentence is from The plain reading, which the request file's agent wrote. It is not his words.
- His words are "by 4 i meant max 4 at once bt overall max 4". The plain reading itself admits it reads "overall max 4" as "not overall".
- "If more than 4 our needed we can do that in the next round" supports more rounds. It does not settle a total cap: "max 4 at once but overall max 4" could also mean four rounds, or four in total with a later round only for follow-ups.
- **Ask:** Raise one PM question: "Is there a limit on how many questions there are in all?" Recommended answer: no limit. Until he answers, keep the no-cap clause `unknown` or out of `decided`.

### F2: The multi-round count line is the agent's own wording, and nothing covers a count that changes. Blocking: no (PM question)
- **Pages:** conventions/template-drafting.md, r.says-how-many-questions-first and x.six-questions-in-two-rounds. start-describing.md, t.counts-before-questions.
- **Evidence:** The line is "Four of six questions before I draft it. Two more come next."
- No PM text has it. Its 3 Dec sources are "this way things dont seem repeated" and "If more than 4 our needed we can do that in the next round", which back a second round but not this sentence.
- It is a fair reading of the 26 Nov count line. But it promises a total before the first answers are in.
- A first-round answer can open or close later questions: Kind, Basis or Stance change which positions apply. No row says what the second round's line says when the promised "two more" becomes one or three.
- **Ask:** Raise a PM question to confirm the wording. Add a row for when the second round's count differs from the promise, or drop the promise ("Four questions now; more may follow.").

### F3: Two readings of "only if an existing template already has" are presented as decided. Blocking: no (PM question)
- **Pages:** conventions/template-drafting.md, r.no-new-tables, x.a-table-in-a-signed-contract-becomes-a-list and x.asked-to-add-a-table. dec.2026-12-03.no-new-tables.
- **Evidence, part 1:** "a signed contract in Extract is not a template, so a table in it is written as a numbered list". The PM said "existing template". A signed MSA's rate schedule is the commonest table Extract meets.
- Keeping it as a list is a defensible reading. But it is the writer's choice and the PM did not decide it. The plain reading lists "a basis, an uploaded file, the template being edited". Its "uploaded file" was not limited to template files. The book narrowed it to "a template file uploaded in Upload".
- **Evidence, part 2:** When a person asks for a table, Clavia writes a numbered list and says "I can't add tables to a template, so I wrote the rates as a numbered list."
- This is a fair reading of "No tables … can be creataed by agent". The new on-screen sentence is the agent's addition, and so is the choice to go ahead with a list rather than ask first.
- That choice also sits against r.answers-are-drafted-as-picked: the person asked for a table and got a list without being asked.
- **Ask:** Both are fair readings. Confirm them with the PM in one question about tables in signed contracts and the reply to "add a table".

### F4: Extract's "Built from your answers" treats a skip and the contracts' majority as the person's answers. Blocking: no
- **Pages:** extract-check-the-contracts.md, x.four-msas. extract-build-and-reply.md, r.the-reply-of-extract and t.built.
- **Evidence:** Under Built from your answers, x.four-msas puts "What most of them agreed — you skipped the wording card" and the difference lines. Under Left out it puts "Order of precedence (section): your answer: not added", though Grace skipped the card.
- r.answers-are-drafted-as-picked says a position Clavia added on its own is never listed under Built from your answers. A skip is not an answer, so the majority values are Clavia's default, not a pick.
- Reading the PM's "what was built from the answers" strictly, a skipped wording card belongs under Added beyond your answers, with the source "what most of them agreed, as the card was skipped".
- **Fix:** Either place it there, or state in r.the-reply-after-drafting that a skipped card's default counts as an answer. In x.four-msas, write "you skipped it", not "your answer: not added".
- **Also:** In t.built the sample difference lines give "(2 of 3 contracts)" and "(3 of 4)" for one template built from K contracts. The counts cannot both hold.

### F5: Some decided rules still cite 26 Nov quotes that describe a plan message. Blocking: no
- **Pages and quotes:**
  - conventions/template-drafting.md, r.type-knowledge-is-worked-examples: "Found in research (case 2) and shown in the plan message"
  - r.nothing-is-assumed: "shows its plan in the chat, and asks every open point"
  - describe-ask-the-questions.md, r.the-questions-are-the-to-decide-items: "items of the plan message (§B2.5)"
  - describe-read-the-ask.md, r.a-type-we-keep-for-a-new-jurisdiction and r.a-new-jurisdiction-asks-no-existing: "then writes the plan message with Kept / Changed / Added / Leaving o…"
- **Evidence:** Each rule body no longer posts a plan. Most also carry the 3 Dec "This replaces the 26 Nov rule …" line, so the meaning holds. This is the round-1 F6 fault on other rows.
- **Fix:** Cut each quote to the words that still hold, as F6 was fixed.

### F6: Small wording that still hints at a shown plan, or uses a status name that differs. Blocking: no
- start-reworking-with-chat.md, x.a-german-msa-in-the-same-chat: "Clavia runs Describe … through its plan, questions and draft". Read with no-plan, "through its plan" could suggest a visible step. Write "makes its plan without posting it, asks, drafts".
- x.an-msa-for-germany (start-reworking-with-chat and describe-read-the-ask) and the 1 Dec sources name the plan status "Leaving out". r.the-plan-labels now says "Left out". The status is never shown, but one name should be used.
- t.translated lists "Built from your answers: … Added beyond your answers: … Please check: …" with no "Left out: …". t.added-a-clause and the rule include Left out. Under "each only when it has items" this is harmless, but the two text rows should match.

### F7: The check row's "every drafted section named once" is broad for a change of scope. Blocking: no
- **Page:** kinds-template-check.md, kind.template-check.plan-and-decisions
- **Evidence:** The row asks that, in an Edit with Chat change of scope, "every drafted section [is] named once in the reply".
- The add-a-clause reply (x.add-a-non-solicitation-clause) names only the new clause and its parts ("Who it covers", "Where it sits"), not the template's other sections.
- It holds if "drafted section" means only sections drafted in this run (r.a-change-of-scope-runs-all-six: "on the part it touches"), but no row says so.
- **Fix:** Add "in the part the change touched" to the check row.

### Agent additions in the sample (point c)

| addition | where | verdict |
|---|---|---|
| "Four of six questions before I draft it. Two more come next." | r.says-how-many-questions-first | Fair reading of the 26 Nov count line plus "next round". It is new on-screen wording and has a gap when the count changes. PM question (F2). |
| "I can't add tables to a template, so I wrote the rates as a numbered list." | r.no-new-tables, x.asked-to-add-a-table | Fair reading. Confirm the wording and go-ahead-without-asking with the PM (F3). |
| "No cap on the total" | two rules | Not what he wrote. PM question (F1). |
| Extract's tables become lists; "uploaded file" narrowed to a template file | r.no-new-tables | Reasonable but not his decision (F3). |
| Contracts listed under Left out, tagged (contract) or (section) | r.the-reply-of-extract | Fair: his "what not" covers both, and it keeps the four labels. |
| Opening sentence for a clause or translation ("Added X …: what it does"; "Translated into German …") instead of "what the template is" | r.ask-add-a-clause, r.ask-translate-or-bilingual | Fair: the template already exists, and the sentence says what changed. |
| The four lists applied to translation | r.ask-translate-or-bilingual | Fair under "exhaustively … not case by case", though 26 Nov names translation as a case rather than a change of scope. |
| Many sources quote The plain reading, not his words (34 of 50) | across the book | Acceptable as a gloss, since each decision page also quotes his words. A plain-reading quote alone should not carry a point his words contradict (F1). |

## 3. check.py

`python3 .claude/skills/write-prd/book/scripts/check.py prd` from the worktree root: every K check is block 0 except **K72 block 3** (screen.template-chat.k.figures, .k.before-first-answer, .k.loads-in-pieces), which is already on main. Known-fault warns are within their limits. Nothing else blocks.

## 4. Summary

- Round 1: 13 fixed, 1 fixed with new questions (F10). None open.
- New blocking: F1, the "no cap on the total" rule rests on the writer's plain reading, against "overall max 4". It needs a PM question.
- New non-blocking: F2 to F7.
