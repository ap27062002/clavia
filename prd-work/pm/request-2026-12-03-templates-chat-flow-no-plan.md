---
who: Hitansh Chandra
date: 2026-12-03
kind: request
part: part-3-templates
feature: feat.template-describe
source: answered in chat, 3 Dec 2026, after a review of the QA chat "Create an SoW template" (tensor-qa, case e_6b10f9e50659b83190e303f9) and the ideal flow page https://claude.ai/artifact/ShKXcxsGHgihKuf4ghrsRF
authority: Hitansh Chandra, for the PM team. His words decide what is new here
---

# Request: the template chat shows no plan, asks up to four at a time, drafts answers as picked, writes no new tables, and replies under new labels

## What he was shown

A review of a QA Describe chat ("Create an SoW template", skill clavia-template-drafting v76):

- Clavia posted the plan, asked three questions, posted the plan again, asked two more, then drafted. The person waited three times before seeing a draft.
- The person picked "Client has a review period, then written approval required". The draft added "deemed accepted if the Client does not respond within the Review Period" and listed it under Decided.
- The plan promised 10 sections and the draft had 13. Definitions and Liability were added, and Change management dropped, with no "Also added" line.
- The schedules were written as markdown tables. The template showed them as raw "| --- |" text, locked with "Change it in Word".
- "Nothing I read settles this" was written four times, and a field was named by its key ("dispute_resolution_courts").
- A suggestion offered "Change the IP assignment to a licence instead" after the person chose full assignment.

He was then shown an ideal flow: research, one card of questions, the draft opens, and the reply says what was built from the answers, what was added beyond them, what was left out and what to check. He was also shown a list of PRD changes to get there.

## His words, as asked and answered

On "Open question for PM and engineering: can templates hold tables? Neither the PRD nor the skill says anything, and the schedules bug comes from that gap.":

> No tables within templates can be creataed by agent, only if an existing template already has then it can redact othersie no

On "Add one line to the SoW example saying acceptance is drafted exactly as picked.":

> This should be common for all typeas and all cases, rihght?

On "The plan before questions was decided from the 26 Nov legal-team feedback. Keep it, but post it once and keep it short.":

> In the ideal flow, there is no plan shown to the user, right? Its just pmanning in the backedn, thehnasking question needed clarification and then when draftef fianlly, it shows what include from where and what not, what to check etc, this way things dont seem repeated

On "The PRD caps a card at four questions, and an SoW needs only three. My ideal page showed five, so it should follow the PRD instead.":

> If more than 4 our needed we can do that in the next round, by 4 i meant max 4 at once bt overall max 4

On "Renaming "Decided" to "Built from your answers" is optional and only changes wording.":

> Lets do it, i liked the ideal chat flow

On whether fixes should be made type by type:

> We should do this exhaustively right and not case by case? Similarly for all your suggestiins, to improve the overall experience?

Then, on the list of PRD changes:

> Start with the PRD pull request

## The plain reading

1. **No plan in the chat.** Clavia still works out its plan (every section In, To decide or Left out, each with its source), but never posts it. After research it says in one line what it found, then asks on the card. The reply after drafting is the one place the plan's lists appear: what was built from the answers, what was added beyond them and from where, what was left out and why, and what to check. This replaces the 26 Nov rule that the plan is a chat message posted before the first question, in Describe, Extract and a change of scope in Edit with Chat alike (Clavia behaves the same in every flow).
2. **At most four questions on a card at once.** When more are needed, the rest are asked in the next round. There is no cap on the total. (His "overall max 4" reads as "not overall": the sentence sets four at once and allows a next round.)
3. **Answers are drafted exactly as picked**, in every template type and every flow. Clavia adds nothing that goes further than, or against, an answer without asking first.
4. **Clavia never writes a new table into a template.** It keeps a table only when the template it starts from already has one (a basis, an uploaded file, the template being edited), and may turn the table's values into fields ("redact"). Otherwise a schedule is written without a table.
5. **The reply after drafting uses the ideal flow's labels:** Built from your answers · Added beyond your answers · Left out · Please check, and opens with one sentence saying what the template is.
6. **Fix it for every type and flow, not case by case.** The wording rules shown with the ideal flow hold everywhere: a question with no source gets a line saying what its answer changes (never "nothing I read settles this"), a field is named as the app shows it (never by its key), and a suggestion never goes against an answer.

## Answers on cards, 3 Dec 2026 (after the second review)

Asked: Is there a limit on the total number of questions Clavia asks before drafting a template? You said: "by 4 i meant max 4 at once bt overall max 4".
Options: No total limit (Recommended): Up to 4 on a card at once. If more are needed, Clavia asks them in the next round, as many rounds as needed. · 4 in total · 8 in total (2 rounds)

> No total limit (Recommended)

Asked: When more questions are coming in a next round, how should the count line read?
Options: Four of six… (Recommended): "Four of six questions before I draft it. Two more come next." If an answer changes how many are left, the next round's count line gives the new number. · Only this round

> Four of six… (Recommended)

Asked: Clavia writes no new table. Are these two readings right? (1) A table in a signed contract in Extract is not a template's table, so it becomes a numbered list. (2) Asked to add a table, Clavia writes a numbered list and says in one line it can't add tables to a template.
Options: Both right (Recommended): Only a template Clavia starts from (basis, uploaded template file, template being edited) keeps its tables. · Keep Extract tables · Ask before a list

> Both right (Recommended)
