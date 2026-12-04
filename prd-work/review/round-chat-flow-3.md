# Review round 3 (last): templates chat flow, no plan (branch prd/templates-chat-flow-no-plan)

Fresh reviewer, read-only. I read `git diff origin/main...HEAD -- prd` (generated/ and answers/ ignored), the 3 Dec request with its card answers, rounds 1 and 2, and both fix rounds.

## 1. Round-2 findings now

| # | status | evidence |
|---|---|---|
| F1 no total cap rested on the plain reading | fixed | conv.template-drafting.r.never-drafts-until-the-ask-is-clear and legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most now quote the card answer "No total limit (Recommended)" and its option text "Up to 4 on a card at once. If more are needed, Clavia asks them in the next round, as many rounds as needed." No page outside generated/ still holds "There is no cap on the total". |
| F2 count line, and a count that changes | fixed | r.says-how-many-questions-first quotes "Four of six… (Recommended)" and "If an answer changes how many are left, the next round's count line gives the new number.", and says the same. x.six-questions-in-two-rounds: "had one of Grace's first answers closed one of the two, the second round's count line would read "One question before I draft it."". t.counts-before-questions matches. |
| F3 two table readings | fixed | r.no-new-tables quotes "Both right (Recommended)", the option text and both readings word for word. Its text, x.a-table-in-a-signed-contract-becomes-a-list and x.asked-to-add-a-table agree with them. |
| F4 a skip counted as an answer; counts | fixed | r.the-reply-after-drafting: "a skipped question is not an answer: what it left, a field or Clavia's default, goes under Added beyond your answers with the source "you skipped it: …"". r.the-reply-of-extract, t.built and x.four-msas put the skipped wording rule under Added beyond your answers ("Wording where they differ: you skipped it: what most of them agreed"). Both sample lines in t.built read "(2 of 3 contracts)". The Mutual NDA example puts "Confidentiality period: a field — you skipped it" under Added beyond your answers. One example still breaks this (new F1 below). |
| F5 26 Nov quotes describing a plan message | fixed | The quotes are cut: r.type-knowledge-is-worked-examples "Found in research (case 2)"; r.nothing-is-assumed "and asks every open point; nothing is assumed and nothing is made up (B2)."; r.the-questions-are-the-to-decide-items "plus Kind, Our side, Basis and Stance when needed."; both describe-read-the-ask rules "compares the company's templates of the type, reads the new jurisdiction's law and samples". No "plan message" is left in conventions or the describe-* pages, except the "no plan message before them" note in t.saved-a-new-version, which says the opposite. |
| F6 wording | fixed | x.a-german-msa-in-the-same-chat: "it makes its plan without posting it, asks, and drafts". No live page outside quotes, changes/ and decisions/ says "Leaving out". t.translated now has "Left out: …". |
| F7 check row too broad | fixed | kind.template-check.plan-and-decisions now reads "an Edit with Chat change of scope, there in the part the change touched". |

**Counts:** 7 of 7 fixed. F4 is fixed on every page round 2 named, but one older example still has the fault (new F1).

## 2. New findings

Sample read in full: all 70 change-note rows in conventions/template-drafting.md, the describe-* pages and start-describing (the rules, examples and text rows: t.drafted, t.reply-variants, t.counts-before-questions, t.saved-a-new-version). I also grepped every live page for the old labels and for wording that posts a plan.

- **(a) Lists left out or old labels:** none in the rules or text rows. A grep for What I used, Decided, Also added, Also taken out, Leaving out, Sections left out and "Nothing I read settles" finds no hit on a live template page outside quotes. Old labels remain in prd/data/proofs.json. Those are the stale proofs the change note names for write-proofs to rewrite.
- **(b) A plan being posted:** none. Each flow says it makes the plan without posting it. "Planned 11 sections" is a working step, not a message.
- **(c) Quotes:** a script read all 76 quotes of the 3 Dec request file in the book. Every one is word for word in the request file, card answers included.
- **(d) Contradictions:** one (F1).

### F1: The Consulting agreement example lists skipped questions under Built from your answers. Blocking: yes
- **Page:** conventions/template-drafting.md, conv.template-drafting.x.a-consulting-agreement-reply (a changed row of this change).
- **Evidence:** In the example, Grace "answered governing law England and Wales and skipped the others". The then-line reads "then, under Built from your answers, governing law England and Wales, with the skipped ones named as fields; under Left out, what was left out and why".
- **Why it is wrong:** r.the-reply-after-drafting (decided) says "a skipped question is not an answer: what it left, a field or Clavia's default, goes under Added beyond your answers with the source "you skipped it: …"".
  - r.answers-are-drafted-as-picked says a position Clavia added on its own is never listed under Built from your answers.
  - start-describing.x.a-mutual-nda-from-the-create-page puts the skipped Confidentiality period under Added beyond your answers.
  - So the same case sits under two different lists, which is the contradiction this round looks for.
  - A proof written from this example would expect the wrong list.
- **Fix (mechanical, no PM decision needed):** "then, under Built from your answers, governing law England and Wales; under Added beyond your answers, each skipped one as "<topic>: a field — you skipped it"; under Left out, what was left out and why".

### F2: The ★ tag example now places the tag "in the reply after drafting". Blocking: no
- **Page:** conventions/template-drafting.md, conv.template-drafting.x.the-confidentiality-clause-is-copied.
- **Evidence:** The given changed from "tagged ★ in the plan" to "tagged ★ in the reply after drafting".
  - The tag drives drafting (r.starred-sections-reuse-company-wording: "When Clavia drafts a section tagged ★"), so a tag in the reply after drafting comes too late to drive it.
  - No reply rule (r.the-reply-after-drafting, t.drafted) says the reply shows ★ marks.
- **Fix:** "tagged ★ in Clavia's plan (not shown)". Or add the ★ mark to the reply rule, if the reply should show it. That would be a PM question, since no 3 Dec text says so.

### F3: Small wording that still reads as if a plan was seen. Blocking: no
- conv.template-drafting.x.the-plan-changed-by-typing, given: "Clavia's plan above holds Non-compete under Left out". The word "above" suggests the plan is on screen. Drop "above".
- legal-template.start-describing.x.an-nda-and-a-dpa (not a change-note row): "Clavia makes the NDA first, with its own plan, questions, draft and reply". This is the same kind as round-2 F6. Write "its own plan (not posted), questions, draft and reply".

### F4: r.the-reply-shape names "what was left as fields" as its own part. Blocking: no
- **Page:** conventions/template-drafting.md, conv.template-drafting.r.the-reply-shape.
- **Evidence:** It reads "say what was built from the answers, what was added beyond them and from where, what was left as fields, and anything left out and why".
  - Read alone, "what was left as fields" looks like a fifth group.
  - r.the-reply-after-drafting has no such list. There, a field from a skip goes under Added beyond your answers, and a "Leave it as a field" pick goes under Built from your answers.
  - The opening sentence also names written-in positions and fields (t.drafted).
  - It holds under "under the labels of r.the-reply-after-drafting", but one clause would remove the doubt.
- **Fix:** "what was left as fields (in the opening sentence and the lists)".

## 3. check.py

`python3 .claude/skills/write-prd/book/scripts/check.py prd` from the worktree root: 68 K checks are block 0. The only non-zero block is **K72 block 3** (screen.template-chat.k.figures, .k.before-first-answer, .k.loads-in-pieces), which is already on main. Nothing else blocks.

## Open findings

- **F1 (blocking):** conv.template-drafting.x.a-consulting-agreement-reply puts skipped questions under Built from your answers, against the decided r.the-reply-after-drafting and the Mutual NDA example.
  - This is the last round, so the fix goes to the person to approve.
  - Question for the person: "The Consulting agreement example lists the questions Grace skipped under Built from your answers. The rule says a skip goes under Added beyond your answers ("a field — you skipped it"). Move them there?"
  - Recommended: yes. It is a one-line edit to the example and needs no PM decision.

## 4. Summary

- Round 2: F1–F7 all fixed.
- New blocking: F1. One example contradicts the skip rule. The fix is mechanical.
- New non-blocking: F2 (★ tag placement), F3 (two "plan" wordings), F4 (the "left as fields" clause).
- Quotes: all 76 quotes of the 3 Dec request are word for word.
- check.py: only K72 block 3, which is pre-existing on main.
