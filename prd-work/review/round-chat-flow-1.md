# Review round 1: templates chat flow, no plan (branch prd/templates-chat-flow-no-plan)

Fresh reviewer, read-only. Compared `git diff origin/main...HEAD -- prd` (commits 6c1466110 and dee7273c9; generated/ and answers/ ignored) against prd-work/pm/request-2026-12-03-templates-chat-flow-no-plan.md.

## 1. Coverage trace

Fully: the book says all of it. Partly: something is missing (named). Changed: the book changes the meaning.

| # | request line | rows that carry it | verdict |
|---|---|---|---|
| H1 | "No tables within templates can be creataed by agent, only if an existing template already has then it can redact othersie no" | conv.template-drafting.r.no-new-tables, .x.sow-schedules-are-numbered-lists, .x.an-uploaded-rate-table-is-kept, kind.template-check.plan-and-decisions, dec.2026-12-03.no-new-tables | Partly. The rule widens "an existing template" to "an uploaded or extracted file" (Extract starts from signed contracts, not a template; see F7). It says "deal values may become fields", which is weaker than "redact" and than conv.template-drafting.r.never-keeps-deal-values. No row says what Clavia replies when a person asks for a table. |
| H2 | "This should be common for all typeas and all cases, rihght?" | conv.template-drafting.r.answers-are-drafted-as-picked ("in any template flow and for any type"), .x.written-sign-off-has-no-deemed-acceptance, kind.template-check.plan-and-decisions, dec.2026-12-03.answers-are-drafted-as-picked | Fully. It reaches every flow through the conventions page and the Check step, which all five flows run. No flow page names the rule, but none has to. |
| H3 | "In the ideal flow, there is no plan shown to the user … this way things dont seem repeated" | conv.template-drafting.r.the-plan-is-made-but-not-shown, .x.the-plan-behind-a-mutual-nda, .r.the-reply-after-drafting, .r.says-how-many-questions-first, .x.six-questions-in-two-rounds, legal-template.describe-ask-the-questions.r.one-research-line-comes-before-the-first-question, kind.template-step.plan, extract-group-and-ask.r.the-plan-counts-contracts-per-section, start-reworking-with-chat.r.a-change-of-scope-runs-all-six | Partly. In two flows the plan's lists never reach the person: Extract's reply text and example (F1), and Edit with Chat's add-a-clause, which is a change of scope (F2). The Describe user story still says "show me its plan" (F4). |
| H4 | "If more than 4 our needed we can do that in the next round, by 4 i meant max 4 at once bt overall max 4" | chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear, legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, .r.the-four-that-change-the-wording-most, conv.template-drafting.x.six-questions-in-two-rounds | Fully, read the plain reading's way: at most four at once, more rounds allowed, no rule caps the total. See F10 for the count line. |
| H5 | "Lets do it, i liked the ideal chat flow" | conv.template-drafting.r.the-reply-after-drafting, .r.the-reply-shape, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, .t.drafted, .x.a-mutual-nda-from-the-create-page, kind.template-step.check, dec.2026-12-03.the-reply-has-four-lists | Partly. Describe and the conventions page use the new labels. Extract keeps "Built <name> as a draft." and its text row has no lists (F1, F3). Edit with Chat's add-a-clause reply has no lists (F2). |
| H6 | "We should do this exhaustively right and not case by case? Similarly for all your suggestiins, to improve the overall experience?" | dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words, conv.template-drafting.r.the-basis-is-written-above-the-card, .r.fields-are-named-as-shown, .r.suggestions-it-never-makes, .r.after-drafting-the-lists-come-back-with-suggestions, .x.put-back-the-non-compete, .x.a-question-with-no-source-says-what-it-changes, .x.the-courts-field-by-its-name | Partly. The rules are general, but Extract and add-a-clause are still handled case by case (F1, F2). "All your suggestions" points to a list that is not in the request file, so it cannot be traced line by line. |
| H7 | "Start with the PRD pull request" | quoted in dec.2026-12-03.the-plan-is-made-but-not-shown | Fully. It is a process instruction and needs no row. |
| P1 | No plan in the chat; one line after research; the reply is the one place the lists appear; this replaces 26 Nov in Describe, Extract and a change of scope | as H3, plus conv.template-drafting.r.the-plan-labels, .r.every-section-has-one-status, .r.from-your-ask-and-not-checked, .r.the-draft-matches-the-plan, kind.template-card.market-samples-not-read, feat.template-extract.scope.plan-and-questions | Partly. The plan, the research line and the 26 Nov replacement are fully carried. "The one place the lists appear" fails for Extract (F1) and for add-a-clause (F2). |
| P2 | At most four questions on a card at once; the rest next round; no cap on the total | as H4 | Fully. "No cap on the total" is implied by "more rounds when more are needed" and stated only in the decision's Why. |
| P3 | Answers drafted exactly as picked, every type and flow; nothing further or against without asking first | as H2 | Fully. The rule also adds "narrows", which agrees with the request. |
| P4 | No new table; a table is kept only when the template Clavia starts from has one (basis, uploaded file, edited template), and its values may become fields; otherwise no table | as H1 | Partly (F7). The book adds "extracted file", which the plain reading does not list. |
| P5 | The reply uses Built from your answers · Added beyond your answers · Left out · Please check, and opens with one sentence saying what the template is | as H5 | Partly (F1, F2, F3, F9). |
| P6 | Fix it for every type and flow; a no-source question gets a line on what its answer changes; a field is named as the app shows it; a suggestion never goes against an answer | as H6 | Fully for the three wording rules. "Every flow" fails for Extract and add-a-clause (F1, F2). |

Totals over 13 request lines: **6 fully** (H2, H4, H7, P2, P3, P6), **7 partly** (H1, H3, H5, H6, P1, P4, P5), **0 missing**. P6's "every flow" is weakened by F1 and F2.

## 2. Findings

### F1: Extract's reply text and examples still show no plan lists. Blocking: yes
- **Pages:** part-3-templates/legal-template/extract-build-and-reply.md; extract-check-the-contracts.md; journeys.md
- **Rows:** legal-template.extract-build-and-reply.t.built; legal-template.extract-check-the-contracts.x.four-msas; Ben's Extract journey, step 8
- **Evidence:** The changed rule legal-template.extract-build-and-reply.r.the-reply-of-extract now adds "the plan's lists as conv.template-drafting.r.the-reply-after-drafting gives them … with "Left out:" for sections there named as "Sections left out:"".
- The text row `t.built` is unchanged: "Built <name> as a draft. Where the signed versions differed, … Left out: Kestrel MSA (on the other side's paper), Acme MSA (not signed by all parties). Open it beside this chat to check it, or ask me to change it." It has no Built from your answers, Added beyond your answers, Sections left out or Please check.
- x.four-msas says "the In counts show in the reply after drafting", but its reply bullet is the old text with no counts or lists.
- Journey step 8 is the same.
- dec.2026-12-03.the-plan-is-made-but-not-shown lists `t.built` and `t.built-several` in `changes:`, but neither row changed.
- **Result:** In Extract, the plan's lists appear nowhere: not before the questions and not after drafting.

### F2: Edit with Chat's add-a-clause is a change of scope but replies with no lists. Blocking: yes
- **Page:** part-3-templates/legal-template/start-reworking-with-chat.md
- **Evidence:** r.a-change-of-scope-runs-all-six says "make the plan without posting it … then reply as conv.template-drafting.r.the-reply-after-drafting says", and names x.add-a-non-solicitation-clause as its example.
- That example, r.ask-add-a-clause and t.added-a-clause give the reply "Added Non-solicitation of staff, with 1 new field. Based on 3 of 4 market NDAs. Read it before it's published." There are no lists, and the answer "12 months" is never listed under Built from your answers.
- **Result:** The two rules disagree on the reply. With no plan posted, the person never sees the plan's lists for this change.

### F3: Extract's reply keeps its own opening and renames a list. Blocking: no (raise with the PM)
- **Page:** extract-build-and-reply.md, r.the-reply-of-extract
- **Evidence:** The reply opens "Built <name> as a draft.", with no counts and nothing on what the template is. The conventions rule wants "one sentence saying what it made, its counts and what the template is".
- The rule also brings in "Sections left out:" in place of the PM's "Left out", a fifth label the PM did not choose.
- The differences block and the contracts left out sit between the opening and the lists.
- **Ask:** Either take the PM's labels as they are, or log a question for the PM.

### F4: The Describe user story still says Clavia shows its plan. Blocking: no
- **Page:** part-3-templates/feature-template-describe.md, line 16
- **Evidence:** "have Clavia research it, show me its plan, ask me only the real decisions and draft it"

### F5: Extract's step rule still says the plan "shows" its counts. Blocking: no
- **Page:** start-extracting.md, legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts
- **Evidence:** "its plan also shows how many of the contracts have each section"
- It is not updated to "in the reply after drafting", unlike kinds-template-step.md.

### F6: A source quote no longer supports its rule. Blocking: no
- **Page:** conventions/template-drafting.md, conv.template-drafting.r.settles-every-point-before-drafting
- **Evidence:** The rule body now says "uses that default only when Clavia names it in the reply after drafting, under Added beyond your answers".
- Its source is still pm:request-2026-11-26-templates.md "… a default may be used only when Clavia names it in the plan message."
- No 2026-12-03 quote backs the move to the reply.

### F7: The no-new-tables rule widens what counts as a starting template, and weakens "redact". Blocking: no
- **Pages:** conventions/template-drafting.md, r.no-new-tables; dec.2026-12-03.no-new-tables
- **Evidence:** "a table already in the template Clavia starts from (its basis, an uploaded or extracted file, or the template being changed in Edit with Chat) is kept as a table, and its deal values may become fields"
- The PM said "only if an existing template already has". The plain reading lists "a basis, an uploaded file, the template being edited", not Extract's signed contracts.
- "May become fields" is weaker than r.never-keeps-deal-values ("each becomes a field").
- No example covers a person who asks Clavia to add a table.

### F8: The plan-and-decisions check now asks for lists that Upload and small edits never show. Blocking: no
- **Page:** part-3-templates/kinds-template-check.md, kind.template-check.plan-and-decisions
- **Evidence:** The check now includes "every drafted section named once in the reply, and every section left out named under Left out".
- Its "calls actions" cell includes start-uploading and start-editing-with-chat. Upload's reply is "Things to look at", and a small change replies in one line. Neither has a plan or these lists.
- **Fix:** Scope that clause to flows that make a plan.

### F9: Describe's reply text row has no "what the template is". Blocking: no
- **Page:** start-describing.md, legal-template.start-describing.t.drafted
- **Evidence:** "Your <name> is ready: N sections and M fields. Liability cap … and governing law … are written in; the rest are fields someone fills in."
- r.the-reply-after-drafting asks for the counts and what the template is ("It stands alone, with a fixed fee …").
- x.a-mutual-nda-from-the-create-page has the same gap. The basis line ("Based on market standard.") partly fills it.

### F10: The count line overstates in a first round of several. Blocking: no
- **Page:** conventions/template-drafting.md, r.says-how-many-questions-first and x.six-questions-in-two-rounds
- **Evidence:** A first round of four says "Four questions before I draft it.", but two more questions follow.
- The 2026-12-03 sources allow more rounds, but no row says what the count line reads when it is not the last round.
- No row states outright that there is no total cap. It is implied, and stated only in the decision's Why.

### F11: Left out and Built from your answers may both list the same answer. Blocking: no
- **Page:** conventions/template-drafting.md, x.a-section-added-after-the-plan-is-named and r.the-draft-matches-the-plan
- **Evidence:** "under Left out, "Liability cap — your answer: no cap"".
- r.the-reply-after-drafting puts "each answer" under Built from your answers.
- No row says whether an answer that drops a section appears in both lists or only under Left out.

### F12: Change bookkeeping is out of step. Blocking: no
- **Pages:** dec.2026-12-03.the-plan-is-made-but-not-shown; dec.2026-12-03.the-reply-has-four-lists; chg.2026-12-03.templates-chat-flow-no-plan
- **Evidence:** The decisions list unchanged rows in `changes:`. dec.the-plan-is-made-but-not-shown lists legal-template.extract-build-and-reply.t.built, .t.built-several and legal-template.describe-base-and-draft.t.saved-a-new-version. dec.the-reply-has-four-lists lists legal-template.start-describing.t.reply-variants.
- The change page's row table leaves out legal-template.start-describing.t.counts-before-questions, which this diff does change.
- Otherwise, every rule or example whose `decision:` names one of the five new decisions is listed in that decision's `changes:`.
- All 40 quotes of the 2026-12-03 request in the book appear word for word in the request file. This includes every quote on the five decision pages.

### F13: Journey step 8 used the old labels; already fixed. Blocking: no
- **Page:** journeys.md, Ana's Describe journey, step 8
- **Evidence:** At 6c1466110 it read "then What I used, Decided, Left out, Please check".
- Commit dee7273c9, made during this review, changed it to the new labels.
- No live page (outside changes/, decisions/, generated/ and answers/) still uses "Here is what I'll put in", "First question below", or What I used, Decided, Also added or Also taken out as reply labels. The only hit is the negative example x.the-plan-behind-a-mutual-nda ("there is no … ").
- No rule says "nothing I read settles". The only hit is x.a-question-with-no-source-says-what-it-changes, as a negation.
- No rule names a field by its key. dispute_resolution_courts appears only as the "never" case.

### F14: check.py blocks on K72, which this branch did not cause. Blocking: no
- **Evidence:** "K72 block 3 screen.template-chat.k.figures screen.template-chat.k.before-first-answer screen.template-chat.k.loads-in-pieces … missing"
- This branch changes no file under prd/screens, so the fault likely came from main.
- Confirm it on main before merging, since the book rule is 0 blocking.
