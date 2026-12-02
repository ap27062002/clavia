---
id: dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call
kind: decision
title: Where Google takes no suggestion is settled by one real call on a table cell, a header and a footer, and a clause across two cells or two tabs is refused with its reason
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# Where Google takes no suggestion is settled by one real call on a table cell, a header and a footer, and a clause across two cells or two tabs is refused with its reason

## 1. Question
Where does Google take no suggestion: a table cell, a header, a footer? The book's example says a
clause in a table's column takes none; the engine tries a cell and holds back only headers and footers,
and it refuses a clause that runs across two cells or two tabs, which no book row says.

## 2. Choice

```decision
id: dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call
slice: slice.google-docs-add-on-sidebar
question: Where does Google take no suggestion (a table cell, a header, a footer), and what does the card do with a clause across two cells or two tabs?
options: [make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason | follow the book's example now: a cell, a header and a footer take no suggestion | follow the engine now: only headers and footers take none]
chosen: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason
reason: the PM settled what the card does where Google takes no suggestion, not where that is; a guess either way turns a working choice off or leaves a choice on that Google then refuses, and one call in a test Google Doc settles it
door: two-way
decided_by: make-decisions agent
date: 2026-11-27
answers: [q.google-docs-add-on-apply-suggestion-places-google-refuses]
cases: [google-docs-add-on.apply-suggestion.k.a-clause-in-a-table-cell, hp.clause-in-table-cell]
changes: [google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed, google-docs-add-on.apply-suggestion.k.a-clause-in-a-table-cell]
row_answer: block
rule_text:
- google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed: **If** the clause sits where Google allows no suggestion, as one real Google call on a table cell, a header and a footer shows, **then the system shall** turn Apply as tracked change and Apply with comment off on that card, with the reason, and keep Apply without tracking; a clause that runs across two table cells or two tabs is refused on the card with its reason.
reference: pm:answers.md "Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays"
reference_option: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason
door_tests:
- stored data: no, nothing new is stored; the card reads where the clause sits in the open Doc
- people part way: no, a card is drawn per run in the sidebar's memory; nobody is inside a wait when the places change
- deletes data: no, nothing is removed; a refused card writes nothing to the Doc
- sends to real people: no, the one real call is made in a test Google Doc in unifyapps.com; the card writes only to the Doc the person applies in, as today
- money: no, nothing is charged
- law or privacy: no, no new data is read or kept; the card reads the same clause words as today
- permissions: no, who may apply is unchanged (google-docs-add-on.r.who-may-use-the-sidebar); only which Apply choices a place offers changes, as the PM already settled
may_change_if: Google changes where suggest mode is allowed, or the real call shows a table cell takes a suggestion only in some cases
```

## 3. Why

### 1. Restate the case
Trigger: Ana opens the Apply menu on the Governing law card. Actor: Ana, Legal access role. The clause
sits in a table cell, a header or a footer, or runs across two cells or two tabs. Result: the card offers
only the Apply choices Google will take. Row: google-docs-add-on.apply-suggestion.k.a-clause-in-a-table-cell.
Hard part: hp.clause-in-table-cell.

### 2. Who is hurt, and how many
Each reader whose contract puts a clause in a table, a header or a footer. Unknown: count on the tenant.
Many NDAs and order forms hold their parties or fees in a table. The load is the one the PM set for a request's
document. If the guess is wrong, each of them sees
a choice Google then refuses, or loses a tracked change Google would take.

### 3. What the reference product does
The PM is the reference. The PM's answer quoted under `reference:` settles what the card does where Google
allows no suggestion, and not where that is. The book's question names Google's release notes as not yet
run. The two request pages read say nothing of tables, headers or footers.

### 4. What our code does today
fe:gdocs/engine/requests/build.ts "const NO_SUGGEST_PLACES = new Set<Place>(['header', 'footer']);" holds back
only headers and footers. fe:gdocs/engine/locate.ts "paragraph.cell !== first.cell" refuses a clause across
two cells. The book rule google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed names no list.

### 5. Options
1. One real call first, then turn the tracked choices off only where Google refused; a clause across two
   cells or two tabs is refused with its reason (picked; it follows the PM's rule).
2. Follow the book's example now: a cell, a header and a footer take no suggestion. If a cell takes one,
   people lose a tracked change for nothing.
3. Follow the engine now: only headers and footers. If a cell takes none, the card offers a choice Google
   refuses, and the person sees a plain error.

### 6. Cost to people part way through
None. A card lives in the sidebar's memory for one run. A person with a card open when the build changes
gets the new Apply choices on the next run. Nothing they applied changes.

### 7. Data shape and undo
Nothing is stored under any option. The list of places is a constant in the page. Changing it back is a
redeploy with no loss. Two-way.

### 8. Law and privacy
n/a: the card reads the same clause words as today and keeps nothing new; the one real call is made in a
test Google Doc in unifyapps.com, so no customer document is touched.

### 9. Pick and why
One real call first. It is the only option that meets the PM's rule in every place, because only Google
knows where it refuses. The refusal of a clause across two cells or two tabs keeps today's engine and stops a
half-written clause.
Pre-mortem: it failed 3 months later because the real call was made on one kind of table only, and a merged
cell still refused. Guard: the call covers a plain cell, a merged cell, a header and a footer, and the proof
names each.

### 10. Proof that it works
Given a test Google Doc in unifyapps.com with one clause in a plain table cell, one in a merged table cell,
one in a header, one in a footer, one across two cells and one across two tabs, and a run of the Mutual NDA
playbook on it, after one real call wrote a suggestion into a plain cell, a merged cell, a header and a footer
and named the places Google refused
When Ana opens the Apply menu on each of the six cards
Then the card of each place where the real call showed Google refuses a suggestion offers only Apply
without tracking, with the reason; the other cards offer all three ways; and the clauses across two cells and
across two tabs are each refused with their reason, and the Doc is unchanged
