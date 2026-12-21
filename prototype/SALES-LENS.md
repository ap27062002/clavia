# Clavia through a sales rep's eyes (14 Dec 2026)

A cut at Clavia as a sales rep would meet it: someone sitting in Salesforce, on an opportunity, with a close date
and a customer waiting. Starting point: the linked Salesforce and Clavia prototype Nishtha built
(`/sales-linked`, branch `sales-prototypes`). This note says what that prototype already gets right, what a rep still
cannot do, and what the `#sales` page in our prototype changes. Prototype only: no behaviour here is decided.

## 1. The rep

**Daniel Park, account executive.** Owns Acme Corp's 2027 renewal ($240,000, closes 15 Dec 2026, stage Negotiation).
He is not a lawyer, he does not open Clavia, and he is judged on the close date. He asks legal for three things:

1. **"Can I say yes?"** A term the customer asked for (Net 45, a longer auto-renewal, a liability cap). He wants a
   straight answer and, if it is a no, who can say yes and how long that takes.
2. **"Where is my paper?"** The MSA he sent to legal, or the one Acme sent back. He wants one line: with whom, since
   when, what happens next, and whether it still lands before the close date.
3. **"I just need the standard thing."** An NDA, an order form, a renewal. He wants to draft it himself from an approved
   template, filled from the deal, with no ticket.

Everything else Clavia does (playbooks, review tables, obligations) is the lawyers' work. The rep should see its
result, not its screens.

## 2. What the linked prototype already gets right

- Clavia is a **tab on the opportunity**, not another app: the rep stays where the deal is.
- **Ask Clavia is scoped to the account** ("How can I help with Acme Corp?"), with the rep's own questions as suggestions.
- **Draft It Yourself or Send to Legal**: the two real choices, one button.
- **One thread, two sides:** Salesforce's Owner, Activity and status follow what legal does in Clavia, and a comment from the
  rep shows in legal's Activity. Ten scripted flows prove it (send, pick up, share a version, reply, ready, Acme's redline).

## 3. What a rep still cannot do there

| Gap | Why it matters to Daniel |
|---|---|
| The list is **requests**, not **the deal's contract**. He must read five rows to learn where the paper is. | His question is one line, not a table. |
| **No clock against the close date.** | The only fact that decides whether he escalates. |
| **Ask Clavia answers in chat**, with no verdict he can act on. | "Net 45?" should come back yes, yes with approval, or no, with the next step as a button. |
| **A "no" has no next step.** | He needs "ask for approval" (who, how long), not an apology. |
| **Draft It Yourself starts from a blank form.** | The account, amount, term and dates are already on the opportunity. |
| **Signed terms stay in the document.** | Renewal date, term, payment terms, auto-renewal belong on the opportunity, where he forecasts. |
| **No view of what Acme changed.** | When the other side's paper comes back he wants the three things that moved, in plain words, not a redline. |

## 4. The cut (`#sales` in our prototype)

One contract, two seats, side by side. **Sam** sits in a Salesforce opportunity; **Sara**, the lawyer, sits in Legal Brain
(Intake). Both look at the **same deal in the same workspace**: Where it stands, The package, Their changes, Our response,
Signature, Conversation, History. The frame differs (Salesforce's, Clavia's); the sections, their order and their look do not.
Either seat changes the one deal and the other sees it. What differs is the action each is given:

| Section | Sam (Salesforce) | Sara (Legal Brain) |
|---|---|---|
| Where it stands | Whose move, for how long, close-date risk, nudge Sara | The same, with "Sam, Sales" as the requester |
| The package | Start a contract (their paper or ours, entity, language, DPA, bundle, urgency, duplicate check), preview, send | Sees the package and the context |
| Their changes | Points sorted by who decides, commercial first; Accept or Counter his own; Loop in legal | The same points, legal first; Accept, Counter, Escalate; mark finance and security reviewed; Send redlines back |
| Our response | Reviews and approves the cover email Clavia drafted, then it goes from his own address | Sees it is waiting for Sam; cannot send it |
| Signature | Final check, the right signer, send for signature | Sees the check |
| After | Key terms written to the opportunity; handoff to customer success and finance | The same record |

From Sam's own walk through a contract: a request filled from the deal; their paper vs our paper; legal text locked and a
change becomes a request to legal; quote and contract mismatch warning; internal comments stripped and a version locked on
send; their reply picked up from his inbox with a silent change caught; a plain-words summary; points sorted by owner and
compared with the playbook; internal comments kept apart; a cover email drafted in sales words, never sent without him; a record
of what we gave and got; whose move it is with nudges; close-date risk; an agent that drafts and never sends.

The customer-facing wording and the playbook's guidance are separate fields: what goes to Acme is never the internal guidance.

## 5. Questions for the PM team (before any of this is the book)

| # | Question | Door |
|---|---|---|
| 1 | Which terms may a rep offer without legal (Net 45? a 12-month auto-renewal?), and who sets the limits? | **one-way (law, money)** |
| 2 | Who approves an exception, and how long does the rep wait? Is that a Salesforce approval or a Clavia one? | **one-way (permissions)** |
| 3 | What may legal's words show the rep: the verdict only, or the clause and the playbook position behind it? | **one-way (privacy)** |
| 4 | Which fields does Clavia write back to Salesforce (renewal date, term, payment terms), and may the rep edit them? | two-way |
| 5 | Does a self-drafted contract go to legal for a copy, or stay with the rep? (The linked prototype copies it.) | two-way |
| 6 | Does the close date change what legal does (priority, due date)? | two-way |
