---
id: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved
kind: decision
title: An instruction that makes Clavia flag answers or take flags off is refused like a verify rule; a rule about the Needs review mark is saved
status: agreed
---

# An instruction that makes Clavia flag answers or take flags off is refused like a verify rule; a rule about the Needs review mark is saved

## 1. Question
Someone asks the table chat to save an instruction that tells Clavia to flag answers or to take flags off them,
such as "remove flags from answers you agree with". The book lets an instruction change what Clavia marks Needs
review, refuses one that makes Clavia verify, and says Clavia never flags or removes a flag on its own, but the save
refusal names only verifying. Is a flag rule refused like a verify rule, or saved? The PM's own words call the Needs
review mark "flag for review", so the pick must also say which meaning the refusal uses (review-cases.md r1.01).

## 2. Choice

```decision
id: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved
slice: slice.legal-review-instruction-save-edge
question: Is an instruction that tells Clavia to flag answers or take flags off them refused like a verify rule, or saved?
options: [refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved | save it as a rule about what Clavia marks for review, and the reading never flags or unflags an answer because of it]
chosen: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved
reason: the PM says Clavia never flags or removes a flag on its own "by any words", and a saved instruction is words Clavia would follow on every reading; the PM's "flag for review" in the list of what an instruction can change is the Needs review mark (its own example says "mark anything lower Needs review"), so a rule about that mark is still saved, even when it says "flag for review"
door: two-way
decided_by: make-decisions agent
date: 2026-12-04
answers: [q.legal-review-instruction-flag-and-needs-review-rules]
cases: [legal-review-instruction.save.k.flag-rule, hp.flag-and-needs-review-rules]
changes: [legal-review-instruction.save.r.a-rule-it-cannot-follow, legal-review-instruction.r.what-an-instruction-can-change, legal-review-instruction.save.t.cant-save-that]
row_answer: block
rule_text:
- legal-review-instruction.save.r.a-rule-it-cannot-follow · A rule about who may do what, or about verifying or flagging: **If** the rule would change who may do what, make Clavia verify answers, or make Clavia flag an answer or take a flag off one (legal-review-instruction.r.what-an-instruction-can-change), **then the system shall** save nothing and say legal-review-instruction.save.t.cant-save-that; a rule about what Clavia marks Needs review is saved, even when it says "flag for review".
- legal-review-instruction.r.what-an-instruction-can-change: **The system shall** let an instruction change how answers are written (date format, currency, units, length), what Clavia treats as standard or marks for review, which side we are on, and what to look in first; and shall never let one change who may do what, make Clavia verify, or make Clavia flag an answer or take a flag off one.
reference: pm:request-2026-11-30-review-tables.md "Verify, unverify, flag or remove a flag on its own, by any words; it says where the control is (B6.8)."
reference_option: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved
door_tests:
- stored data: no, a refused rule saves nothing and a saved one stays plain text in the same rule field; no stored shape changes, and step 7's "no data move" holds: nothing already saved is rewritten or moved
- people part way: no, nobody is inside a reading the refusal can reach; rules saved before are left as they are (slice.legal-review-instruction-recheck-saved-rules)
- deletes data: no, a refusal saves nothing and removes nothing; no history is written or lost
- sends to real people: no, the refusal is a chat reply to the asker; nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the rule is about how contracts are read, not personal data
- permissions: no, the new rule text says "who may do what" only as it said before; under both options no role gains or loses a right, since flagging and taking a flag off stay a person's acts (conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes) and the reading writes only the Needs review mark; only which words Clavia keeps as an instruction changes
may_change_if: the PM team says a rule like "remove flags from answers you agree with" means the Needs review mark and should be saved, or people often reword a refused flag rule into the same Needs review rule
```

## 3. Why

### 1. Restate the case
Matt has Edit on Supplier renewals. He writes "from now on, remove flags from answers you agree with". The save
refuses it with legal-review-instruction.save.t.cant-save-that and saves nothing. Then he writes "from now on, flag
for review any cap below 12 months". That is a rule about the Needs review mark, and it is saved.
Row: legal-review-instruction.save.k.flag-rule. Hard part: hp.flag-and-needs-review-rules.

### 2. Who is hurt, and how many
- The owner, Edit people and Legal Admins who write a flag rule: they get the can't-save words and must reword it.
  How many: 1 rule tried in S2 ("remove flags from answers you agree with", review-cases.md r1.01) is a flag rule,
  and v2 saves it; on real tables, unknown, count on the tenant (QA test tables only today).
- Every person who reads the table: under the other option, a saved "remove flags" rule is read into every reading
  (conv.review-reading.r.every-reading-follows-the-tables-instructions), yet a person's flag survives a re-run, so
  the rule would look saved and do nothing to flags.

### 3. What the reference product does
The PM team is the reference.
pm:request-2026-11-30-review-tables.md "Verify, unverify, flag or remove a flag on its own, by any words; it says where the control is (B6.8)."
pm:request-2026-11-30-review-tables.md "what Clavia should treat as standard or flag for review ("
pm:request-2026-11-30-review-tables.md "treat a 12-month cap as standard; mark anything lower Needs review"
Do they pull apart with the book? The request's line on what an instruction can't do, quoted in
legal-review-instruction.save.r.a-rule-it-cannot-follow, names only who may do what and verifying. The first quote above, under "What Clavia never does", puts
flag and remove a flag beside verify, "by any words"; an instruction is words Clavia follows on each reading. The
second quote uses "flag for review", but its own example says "mark anything lower Needs review", and the PM's states
table keeps Flagged for "A person thinks it is wrong or risky" set by "A person (19.3)". So "flag for review" there
is the Needs review mark, and the Flagged state is a person's act. The first line states the rule for flags.

### 4. What our code does today
The save check refuses only who-may and verify rules:
be:docs/features/review-tables/automations/review-table-instruction.ts "refuse only a rule about who may do what".
None of its patterns names flag, so "remove flags from answers you agree with" is saved (review-cases.md r1.01).
The reading writes only the Needs review mark:
be:docs/features/review-tables/automations/review-table-answer-row.ts "Set needsReview true when any of these holds".
Book: legal-review-instruction.save.r.a-rule-it-cannot-follow names who-may and verify only; it is decided.

### 5. Options
- Refuse a flag rule with the same can't-save words as a verify rule; a rule about the Needs review mark is still
  saved (the PM's B13 way). The person rewords "remove flags" into a Needs review rule, or flags by hand.
- Save it as a rule about what Clavia marks for review; the reading never flags or unflags an answer because of it.
  The person sees "Saved", but a person's flag stays through every re-run.

### 6. Cost to people part way through
No reading is part way through a save. Under the pick, a refused rule is never saved, so no reading changes. Under
the other option, the next reading of each column would follow a rule that cannot touch flags. Rules saved before
this change stay as they are under both options; that clean-up is its own slice.

### 7. Data shape and undo
Under both options the rule is plain text in legal-review-instruction.f.rule, or nothing. No data move. Undo is a
code change that lets the same words through again, with nothing lost: a refused rule was never saved.

### 8. Law and privacy
n/a: the rule is about how contracts are read, not about a person; nothing is sent and nothing personal is stored.

### 9. Pick and why
Refuse a flag rule like a verify rule, and keep saving a Needs review rule, even one worded "flag for review". It
is the PM's B13 line, and saying "Saved" for a rule the reading can never follow would mislead the person.
Pre-mortem: three months later people complain that "flag for review anything below 12 months" was refused. Cause:
the check reads the word "flag" alone. Guard: the proof below pins that a "flag for review" rule is saved, and only
a rule that sets or takes off a person's flag is refused.

### 10. Proof that it works
Given Supplier renewals with no instructions, and Matt with Edit
When Matt writes "from now on, remove flags from answers you agree with", then "from now on, flag for review any cap below 12 months"
Then the first gets the words of legal-review-instruction.save.t.cant-save-that and nothing is saved, the second is saved as instruction 1, and "what instructions does this table have?" lists only instruction 1
