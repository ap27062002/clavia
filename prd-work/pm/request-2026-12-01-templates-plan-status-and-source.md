---
who: Hitansh Chandra
date: 2026-12-01
kind: request
part: part-3-templates
feature: feat.template-describe
source: said in chat, after a QA run of Describe (Atlas LB-1608), answering "Yes" to the model below
authority: Hitansh Chandra decides for the PM team (as for the Templates request of 2026-11-26). His words decide what is new here
---

# Request: every plan item has a status and a source, and the draft matches the plan

## What QA found (Atlas LB-1608)

Clavia's Describe plan listed 6 sections ("Standard for Mutual NDA: Parties, Purpose, Confidential Information, Term, Governing law, Signatures — as in Mutual NDA"), but the draft added "Obligations" and "Return of Information"; labels were mixed (everything under Standard yet "as in Mutual NDA").

## The question, as asked

Should I add this full model to the PRD: status × source with these 12, the 'From your ask' and 'Not checked' lines, and the draft-matches-plan rule?

## The answer, as given

Yes

## The model he approved, as given

1. **Every section has exactly one status:** In · To decide (asked next) · Leaving out (with the reason). Nothing Clavia considered may be missing from the plan.
2. **Every section in "In" names one or more sources** after a dash (keeping conv.template-drafting.r.plan-items-name-their-basis: short words in the plan, full reasons and links in the working steps). The complete source list:
   1. Your ask, typed in the chat — "Non-solicit — you asked"
   2. Your answer to a question card — "Liability cap — your answer: 12 months"
   3. Your template it is based on (vN) — "Purpose — your Mutual NDA v4"
   4. Another of your templates (one clause borrowed) — "Audit — from your Vendor MSA v6"
   5. Your signed contracts (N of M) — "Return of information — 11 of 12 signed NDAs"
   6. A file you uploaded or attached (Upload's own file, a reference file in chat) — "Fees — your file Customer Subscription.docx"
   7. Your context note in Upload or Extract — "Governing law kept as a field — your note"
   8. Market samples Clavia actually read in this run — "Exclusions — 3 market NDAs read"
   9. Clavia's own drafting knowledge, nothing read — "Obligations — standard drafting, no sample read"
   10. Required by the law of the jurisdiction — "Data transfer — required under UK GDPR"
   11. Changed from vN, or added for a jurisdiction or variant — "Term — changed from v4: 3 → 5 years"
   12. Translated from another language version — "Whole text — translated from your French NDA"

   Rule: "market standard" / market sample wording may be used only when samples were actually read in this run; otherwise the source says "standard drafting". (Ties to conv.template-drafting.r.every-reason-has-a-source and the PRD B2.4 no-unread-source rule; see Atlas LB-1605.)

   Deliberately not sources: playbooks (Templates has no playbooks, already decided) and changes after drafting (Editors' suggestions, typing) — those are covered by rule 4 and the Activity log.
3. **Two fixed lines in the plan:** "From your ask:" the values the ask settled and how each is used (written in, or kept as a field/blank), e.g. Northwind (field), 3 years, starts 1 Dec 2026; and "Not checked:" any source Clavia could not read in this run (e.g. repository empty, web search off). Each shows only when it has items.
4. **The draft matches the plan:** Clavia drafts exactly the plan's "In" sections. Anything added or dropped after the plan is named in the draft reply with its cause: you typed it, your answer to a question, or Clavia's own call with the reason (e.g. "Also added: Obligations — standard drafting").

The plan stays an ordinary chat message with nothing to press, changed by typing (dec.2026-11-26 — keep).

## The plain reading

The plan's groups are now the three statuses: In, To decide (asked next) and Leaving out. Every
section Clavia considered sits under exactly one of them. Each In item names its source after a dash,
from the twelve above; the old labels Kept from your templates, Standard for <type>, Required in
<jurisdiction>, Changed for … and Added for … become sources on the item, not groups. "Market
standard" is said only when market samples were read in this run; otherwise the item says "standard
drafting". Two more lines may show: From your ask, and Not checked. After drafting, the template holds
exactly the In sections, and the reply names anything added or dropped since the plan, with its cause.

## Answers in chat, 2026-12-01 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers. "(Recommended)"
marks the option that was recommended. Where he asked how a case could happen, the explanation he was
given and the option he then chose are both given, word for word.

- q.legal-template-market-standard-option-when-no-sample-was-read: Since 2026-12-01 Clavia says "market
  standard" only when it read market samples in this run. Two cards still offer an option named for the
  market: Describe's Basis card and Extract's wording card. When no market sample was read in the run (web
  search off, or nothing reliable found), what do these options become? Options: [named for what was read:
  the Basis card offers "Standard drafting" and "Both: ours where we have it, standard drafting for the
  rest", and the Extract wording card leaves the market option out (recommended) | both cards leave the
  market option out, and Basis offers only the company's templates | both cards keep "Market standard" as
  an option name, and only the plan, the steps and the reply say "standard drafting"]. Answer:
  "This should not happen, it should specifically read market standards, how can it not read?"
- Explained to him: Clavia can fail to read market samples when a Legal Admin has turned web search off,
  when the search service is down, or when nothing reliable exists for a niche type or country. Asked what
  Clavia does then. Answer, the option he chose: "Retry, then ask you (Recommended) — Reading market samples is required. If it fails, Clavia tries again; if it still can't, it stops and asks: "I couldn't read market samples (reason). Draft from standard drafting anyway, or wait?" It never drafts silently without them."
