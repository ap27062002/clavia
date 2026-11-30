---
id: dec.2026-11-30.a-name-the-person-gave-is-kept-as-given
kind: decision
title: The other side's name a person gives is kept as they gave it, never swapped for a company a lookup found
status: agreed
---

# The other side's name a person gives is kept as they gave it, never swapped for a company a lookup found

## 1. Question
Clavia looks the other side up on the web when the person names it, and the companies a lookup
finds become the options it asks with. When the person says their company is not among the
companies found, what does the draft's counterparty hold?

## 2. Choice

```decision
id: dec.2026-11-30.a-name-the-person-gave-is-kept-as-given
slice: slice.lb-1311-name-kept-as-given
question: When the person says the company they named is not among the companies a web lookup found, what does the draft's counterparty hold?
options: [the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place; the closest company the lookup found, stored as the counterparty, with Clavia saying which one it used; the person's words and the company the lookup found, stored side by side]
chosen: the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1311: the draft's counterparty is the person's own answer, and Clavia never overwrites an answer with a guess of its own; the skill's step 1 already says a lookup's companies are only the options it asks with, so the fix is in the skill's own words, and it keeps the free-text counterparty dec.2026-11-15.counterparty-is-free-text-on-each-document settled for the Repository
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: [q.legal-intake-settings-create-request-what-an-unmatched-name-holds]
cases: [legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup, hp.a-name-no-lookup-found-keeps-the-persons-words]
changes: [legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given]
row_answer: keep
reference: silent: what the draft's counterparty holds when the person says their company is not one of the companies a web lookup found
read:
- pm:answers.md
- pm:request-2026-10-28.md
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-25-teams-intake.md
- pm:request-2026-11-24-intake-by-email.md
- pm:request-2026-11-16-lb-898-intake-list-keeps-sort.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-16-settings-skills.md
searched: [counterparty name, other side, look up, register, fill in the details]
reference_option: none
door_tests:
- stored data: no, the name is kept in the same `counterparty` facts and the same `counterpartyName` column; nothing new is stored and no data move happens, so there is nothing here a later code change cannot undo
- people part way: no, a draft is not a wait, a queue or a run somebody is inside, and the change reaches no waiting state
- deletes data: no, nothing is removed from a draft; a name already stored stays as it was
- sends to real people: no, no email, message or outside call leaves the app
- money: no, nothing is charged
- law or privacy: no, the name is the other company's business name, and the person typed it themselves
- permissions: no, no right changes; the same people start a request and the same people write its draft
may_change_if: the legal team wants a name a lookup did not find flagged on the request for somebody to check
```

## 3. Why
The person's own words are the one answer a lookup cannot improve on, and the counterparty on a
draft is free text (dec.2026-11-15.counterparty-is-free-text-on-each-document). It is two-way:
whether a name no lookup found is stored as given or marked for somebody to check can be swapped by
a code change with no loss, and nothing new is stored. Engineering decided it on 2026-11-30, so no
PM answer is needed.

The ticket is Atlas LB-1311, "Submit with AI changes the other side's name to one from its list",
found by the automated QA run of 2026-11-28. Clavia's `intake-drafting` skill is where the change
goes: its first step looks the other party up on the web and its companies are what the question
offers, so a name the lookup did not find had nothing to hold it, and the draft's counterparty took
one of the companies found
(`be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word"`). The book
had no row for this case; the rule below is added under this decision, and the agent's own
instructions already say a name is stored as the person gave it
(`be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them"`).

### 1. Restate the case
Priya asks in a Submit with AI chat for an NDA with a company called Kestrel Freight. Clavia looks
that name up, finds no registered company of it, and asks about the other side with the companies it
did find as the options. Priya says hers is not one of them. Rows and hard parts:
legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup,
hp.a-name-no-lookup-found-keeps-the-persons-words.

### 2. Who is hurt, and how many
Anyone who asks for legal work in a chat and names a company a public register does not carry — a
trading name, a new company, a small supplier: unknown, count on the tenant. They are hurt by being
shown a draft that says a company they never named.

### 3. What the reference product does
The book's reference is the PM team (dec.2026-10-27.pm-is-the-reference), and no PM answer speaks to
this case: searched `prd-work/pm/answers.md` for what the draft's counterparty holds, and the two
requests that named it — `prd-work/pm/request-2026-10-28.md` ("Clavia looks it up and fills in the
details") and `prd-work/pm/request-2026-11-12-repository.md` — say a lookup fills details in, never
that it replaces what the person said. So the reference is silent, and engineering decided it.

### 4. What our code does today
The skill's step 1 is the whole of it:
`be:.claude/skills/intake-drafting/SKILL.md "companies you found as the options"` — the companies a
lookup found are what the question offers, and before this change nothing said what happens when
none of them matches. The draft's own field is
`legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given`, and
Update Draft keeps the name column in step with the facts
(`be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "counterpartyName = str(set.counterparty.legalName) ?: str(set.counterparty.name)"`).

### 5. Options
1. Keep the person's words as they gave them; never match or store a company the lookup found in
   their place (the chosen one).
2. Store the closest company the lookup found, and say which one was used.
3. Store the person's words and the company the lookup found side by side.

### 6. Cost to people part way through
None: a draft is not a queue or a wait, and nothing already inside one changes. A draft made before
the change keeps the name it holds until the next turn's words arrive.

### 7. Data shape and undo
Nothing new is stored: the same `counterparty` facts and the same `counterpartyName` column hold the
name, and a later move to flagging an unmatched name is a code change with no data move. That is why
this is a two-way door.

### 8. Law and privacy
n/a: the value is the other company's business name as the person typed it, not personal data; and
nothing leaves the app, so no CAN-SPAM or GDPR duty is in play here.

### 9. Pick and why
Option 1, engineering's pick (Harshal Kotti, 2026-11-30): the person's answer is the fact, and a
lookup's list is only what Clavia asks with. Option 2 shows a client a company they never named;
option 3 puts two different names on one field and makes the draft say something nobody settled.
Pre-mortem: a person types a name the register spells differently and legal reads the wrong company.
Guard: the rule says the words are kept exactly as given, and legal reads them on the draft as on any
other field.

### 10. Proof that it works
Given Priya asks in a Submit with AI chat for an NDA with a company called Kestrel Freight, and
Clavia's web lookup finds no registered company of that name
When Priya says the company she named is not one of the companies the lookup found
Then the chat's draft is with Kestrel Freight, the words she gave, and no company the lookup found is
matched to it or stored in its place
