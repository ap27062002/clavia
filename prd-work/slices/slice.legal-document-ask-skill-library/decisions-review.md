---
slice: slice.legal-document-ask-skill-library
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, wrote no decision and no question of this slice)
judged: 26477b66b3dc3c76cf94681897155a0d89e21422686d58ac1a94b9706f8048f9
skill_version: git:3c1df3f5 files:a85c1012
---

# Decision review, round 1: slice.legal-document-ask-skill-library

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

None: this slice has no decision page and `blind_doors.py` wrote 0 blind copies. Its one outcome,
`q.legal-document-ask-in-pane-skill-library-which-skills`, is a question, not a two-way decision — correctly
so: the maker answered all 7 door tests `no` (a two-way door by the tests), but a person (Sujal Aggarwal, in
`today.md` line 23: "Sujal Aggarwal, 2026-11-14 23:19 IST" is the request's own timestamp — the actual hold
request is recorded in the question block itself, `asked_by: person: Sujal Aggarwal, 2026-11-15`) asked to
keep it open for the PM anyway. `decision-maker.md` section 3 explicitly allows this: "If a person asked to
keep a two-way question open for the PM ..., it is their call. Write it in questions.md as a one-way question
with asked_by: person: <name>, <date>, and keep your 7 honest no answers. Never decide it yourself." The
outcome does exactly that. This is not a `wrong-door` finding; it is the documented exception.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

None: no finding survived this round. See the checks below.

## Pre-mortems
It is 3 months later and q.legal-document-ask-in-pane-skill-library-which-skills failed: the legal skill
count on Clavia's agent has grown past 30 (Pranshu Lakhotia keeps attaching more), the "/" menu is now a
long unreadable list, and someone wants a few of Clavia's own 5 working skills (e.g. document-review) back
in the Ask Clavia menu too, but the PM question is still unanswered and the build has shipped on the
recommended default. Guard: yes, already written in step 9 — "nothing about the pick is hard-coded — the
list is read live off the agent (hp.list-on-the-agent), so answering later, either way, needs no code
change." The menu-length risk itself has no guard (no sort, search-narrowing-only, or cap is mentioned), but
that is a UI-polish risk, not a door the question's answer would change, and the proof (step 10) only
promises the 14-vs-5 split, not a length cap — not a finding against this outcome, since nothing in
hard-parts.md or cases.md asked for one.

## Checks performed

1. **Quotes.** The outcome's own reference check is `silent`, not a quote, so there is no reference-product
   quote to open. I instead verified the two sources it names in `searched`/`read`:
   - `pm:request-2026-11-15-word-ask-skill-library.md` — opened in full. It says, read plainly: "The skills
     meant are the legal skills attached to Clavia's agent (`clavia_agent`) on QA on 2026-11-14: 14 skills
     named `legal-...`, such as legal-nda-triage and legal-contract-summary, beside Clavia's own 5." This
     backs step 3's claim that the request names the 14 legal skills but is silent on whether Clavia's own 5
     should also show. Confirmed, not a `quote-does-not-say-it`.
   - `pm:answers.md` — grepped for "skill", "skill library", "offer", "which skills": the only two hits
     (lines 331, 395) are unrelated questions (an editor-opening request, a thoughts-summary request). No row
     answers this question. `silent` confirmed, not `missed-reference-page`.
2. **Silent claim.** Checked as above — silent is correct, not a missed page.
3. **Doors.** No two-way decision page exists for this slice (`blind_doors.py` wrote 0 copies). The outcome's
   own door_tests were re-derived from first principles, not copied: nothing new is stored (the pick only
   changes which names an already-existing agent-attachment list returns at read time); nobody is mid-run
   when the list changes, since a chat reads the list live at "/"-time; nothing is deleted; nothing is sent
   outside the app; no money; the skills shown are already attached to the legal team's own agent and the tab
   is already gated by `legal-document.ask-in-pane.r.who-may-ask` (`who_may: [actor.lawyer, actor.legal-admin]`,
   confirmed at `prd/part-4-requests/legal-document/ask-in-pane.md:8`); and the same two roles may ask either
   way. All 7 came out `no`, matching the maker's. No `wrong-door` finding.
4. **Pick lands / new use / adds-what-no-one-chose.** This outcome is a question, not a decision — it
   `picks` nothing; it recommends an option and runs ahead on it as a default while waiting. Hard part
   `hp.list-on-the-agent` (`becomes: q.legal-document-ask-in-pane-skill-library-which-skills; proof: on QA, /
   lists the 14 legal skills and none of Clavia's own 5`) gives the recommended option a home: a proof row.
   Not `pick-lands-nowhere`. No new link use is created (the skill id already rides on the existing
   agent-attachment relationship); not `new-use-no-book-link`. No `rule_text` is written by this outcome (it
   only re-states the existing rule's own open clause), so `adds-what-no-one-chose` does not apply.
5. **Options and part-way.** Options named: (1) the 14 legal skills only, Clavia's own 5 hidden (recommended);
   (2) every skill attached to the agent, Clavia's own 5 included; (3) a short PM-named list. A fourth that is
   missing and plausible: skills grouped or sorted by category once the count grows (the pre-mortem's own
   concern) — not raised as a formal finding since hard-parts.md's prompt list marks "Scale and read limits"
   and "Abuse" as not applicable here, and no cases.md row or hard part asks for it; I flag it only in the
   pre-mortem. Part-way: checked and correctly "does not apply" — a chat reads the list live, nobody is
   mid-chat when the list changes (confirmed against `cases.md` section 4, "None: no touched action is on a
   thing that people part way through reach").
6. **Law.** n/a is correctly reasoned: no personal data shown or sent, the skills are already attached to the
   legal team's own agent, and the tab stays gated by `r.who-may-ask`. Agreed.
7. **Proof.** Step 10's Given/When/Then names a QA state (14 legal skills offered, Clavia's own 5 attached
   but hidden) that does not exist yet — it is the state the recommended option, run as the default, must
   produce. A tester can run it once the build ships on the default. It is falsifiable (fails if the build
   instead offers all 19, or fails to hide Clavia's own 5). Not `weak-proof`.
8. **Code quotes used elsewhere in this outcome's reasoning** were also re-opened and match verbatim:
   `app/src/ask/copilotSettings.ts:54-55,58` "no extra buttons — no Skills, no Model Switcher... `actions: []`
   so none come back", and `app/src/ask/AskScreen.tsx:10-12` "the model picker and skills buttons are left
   off... need SDK 0.9.0" — both exact, both read in full with surrounding lines, confirming step 4's "today"
   claim that no list-limiting code exists yet.

## Result

Nothing to report as a finding this round. The slice's one outcome is correctly filed as a one-way question
(at the person's own explicit request, despite all 7 door tests reading `no`), its reference check is
correctly `silent` after both named sources were opened and grepped, its code-today claims are verbatim, its
hard part has a proof home, and its law/privacy and part-way answers hold. `check.py` reports 0 on every
blocking line (D1–D27) before and after this review.
