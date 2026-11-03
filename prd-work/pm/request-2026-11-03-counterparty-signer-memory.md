---
who: Apoorva Ankit
date: 2026-11-03
kind: request
part: part-4-requests
source: said in chat, directly after the two UAT signing answers, on the Send dialog's counterparty signer
---

# Request: the counterparty's signer is remembered per counterparty

The PM's words, as given.

the settings behaviour, routing behaviour all will take place in the later pahse for now in the
signers open the free form which comes on edit button but for per counterparty store that name and
email and then fetch it against the counterparty next time and show that selected state if not
present show a free form for user to enter

## What this says, read plainly

1. **Settings and routing behaviour stay in the later phase** — a reaffirmation of the Part-1
   baseline (all rules off), not a new decision.
2. **The counterparty signer's Edit button opens a free form** (name and email) — as the artifact's
   Send dialog already shows.
3. **Entering a signer stores that name and email against the counterparty** — per counterparty, not
   per request.
4. **The next send for the same counterparty fetches the stored signer and shows it selected.**
5. **No stored signer for that counterparty → the free form, empty, for the user to enter one** —
   and entering it stores it (point 3).

This refines spec §10.1, which remembers only "the signer from the last envelope" on the same
request; the PM's version remembers across requests, keyed by the counterparty.

## What the PM did not say, and must not be read into this

- Where the stored signer lives. "Against the counterparty" implies the counterparty record — which
  in this book is `OBJ_lb_counterparty`, a not-written row — but on `legal_request` the counterparty
  is an embedded object with no key. Whether the store is the register's record, a new column, or
  something else is the developers' call; the requirement is only that it survives across requests
  for the same counterparty.
- What happens when two requests name the same counterparty spelled differently — matching is the
  register's problem, not this rule's.
- Nothing here changes who signs for our side (admin-set in Settings, answered the same day) or the
  DocuSign default.
