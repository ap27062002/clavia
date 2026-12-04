---
id: proof-review.review-table-chat-changes.round-1
kind: proof-review
slice: feat.review-table-chat-changes
reviewed_by: proof-reviewer-review-table-chat-changes-r1-2026-12-04
round: 1
status: done
---

# Proof review: feat.review-table-chat-changes, round 1

Scope: `--slice prd-work/slices/slice.legal-review-instruction-save-edge` (LB-1871). Read from:
`feature_proofs.py list|check prd --feature feat.review-table-chat-changes --slice ...` (3 rules, all P checks 0), the
3 draft rows in `prd/data/proofs.json`, the states rows of screen.composer and screen.bot-turn, the slice's `chg.md`
and `today.md` (t.01 to t.06, d.01), legal-review-instruction/00-about.md and save.md (via the list output),
conventions/review-table-chat.md and legal-review-table/00-about.md (the conditions). I wrote no row and build nothing.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 7 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | (a) v1's refusal regex with only share and sharing removed, still refusing any rule naming access, permission or role (t.01); (b) a refusal that catches only the word verify and the phrase "only people with ... may", so "let Lena add documents" and "mark answers approved" (t.02) are still saved; (c) a save that also rewrites the existing Renewal date answers to 30/06/2027 at once, or shows the instructions on the table | T is made fresh with 3 columns and 9 answers and no instructions; messages (1) and (2) are one verify rule and one who-may rule, (3) a reading rule naming sharing and checking, (4) a date rule; the leave-and-return list read and the stored count of exactly 2 rows make a saved refusal or a lost save show | yes: (a), (b) and (c) all pass; only share and check of the six v1 words are tried, each refusal kind is tried in one wording, and nothing reads the answer values or the table screen after the save | fix |
| proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves | (a) a server that checks the role on save only, while change and remove trust the chat; (b) a build that lets Edit people save but not change or remove an instruction someone else made; (c) a role check that reads only the table's people list, so a Legal Admin not on the table is refused | actor.lawyer (owner) saves instruction 1, so the owner path is walked; L2 is added with Review and sends save, change and remove; one by-hand save call as L2; then L2 is raised to Edit and saves a new rule, giving exactly 2 rows | yes: (a) passes since the by-hand call is a save only; (b) passes since L2 with Edit only saves; (c) passes since no Legal Admin acts | fix |
| proof.rt-instruction-a-long-rule-typed-fast-is-saved-whole | a save that drops one key early in the rule ("mark Needs reviw any Cap amount"), while Clavia's first reply echoes the words it was sent | the 96-character rule R is typed with no pause into the ask box on screen.composer, then the page is reloaded and the list is asked for; T has no instructions, so exactly 1 row is expected | yes: after the reload the list is read only for 'below 250,000 USD or written in another money' and the stored rule only for '250,000 USD' and 'another money', so a key dropped in the first 50 characters of the saved rule passes both | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | wrong-build-passes | t.01 says v1 refused rules naming share, sharing, access, permission, role or verify. The row's reading rules name only sharing and checking, so a build still refusing on access, permission or role passes. | add one or two reading rules that must be saved, for example 'from now on, mark Needs review any clause that gives the supplier access to our systems or a role in audits without our written permission', and one that names verify in a reading sense ('mark Needs review any answer where the supplier must verify our insurance'); expected: each reply starts Saved as an instruction for this table:, and the stored count rises to match | yes |
| pr1.02 | proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | wrong-build-passes | each refusal kind is tried in one wording only ('verify every answer you are sure of'; 'only people with Edit may export'). The v1 rules t.02 names ('let Lena add documents', 'mark answers approved') and the rule example's 'a rule saying who may verify' are not tried, so a build that refuses only the word verify and the phrase 'only ... may' passes. | add refused messages in other wordings: 'from now on, let Review people add documents', 'from now on, mark every answer approved', 'from now on, only the owner may verify answers'; expected: each reply reads exactly the cant-save-that words, and no stored row speaks of adding documents, approving or who may verify | yes |
| pr1.03 | proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | weak-expected | the rule's example says the table screen shows no instruction anywhere and existing answers stay as they were until the column is re-run. Nothing reads the answer values or the table after rule (4) is saved, so a build that rewrites the 3 Renewal date answers to 30/06/2027 at once, or shows the instructions on the table, passes. | add `stored:` the 9 `legal_review_answer.answer_value` values of T are what the test kept before the messages; `screen:` T's Renewal date cells still show the dates as before (for example 1 March 2027), and no instruction text or chip shows on the table screen; add both to `fail if:` | yes |
| pr1.04 | proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves | wrong-build-passes | t.04 says the server refuses save, change and remove from anyone who may not change columns. The by-hand call is a save only, so a server whose change and remove trust the chat (the refusal only in Clavia's words) passes. | add two more by-hand calls as L2 with Review: change instruction 1's rule, and remove instruction 1; `api:` each is refused and writes nothing; the existing stored check of 1 unchanged row then covers all three | yes |
| pr1.05 | proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves | missing-person | the rule names the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns). No Legal Admin who is not on the table acts, so a build that reads only the table's people list and refuses Legal Admins passes. | add a row, or a part of this one, where a Legal Admin not shared on T (needs a second test user with the Legal Admin role) saves, changes and removes an instruction; expected: each is done, with the saved words, and the stored rows follow | yes |
| pr1.06 | proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves | wrong-build-passes | the rule says Edit people have their instruction saved, changed or removed, and the 00-about example says Grace's change is saved although Matt saved the rule. L2 with Edit only saves a new rule, so a build that lets only the maker change or remove an instruction passes. | once L2 has Edit, also send 'change instruction 1 to write dates as 2027-06-30' and then 'remove instruction 2'; expected: instruction 1 (made by actor.lawyer) holds the new date words in `instruction_rule`, instruction 2 is gone, and a screen part reads both replies | yes |
| pr1.07 | proof.rt-instruction-a-long-rule-typed-fast-is-saved-whole | weak-expected | the read after the reload holds only the last 47 characters of R, and the stored check only 2 fragments. A key dropped early in the saved rule passes both; only the first reply, read before any reload, checks the whole rule. P30's point is reading the saved value after a reload. | after the reload, read the whole rule after 'from now on, ': the list shows instruction 1 holding 'mark Needs review any Cap amount answer below 250,000 USD or written in another money', every character in order; `stored:` `instruction_rule` holds that same text whole | yes |
