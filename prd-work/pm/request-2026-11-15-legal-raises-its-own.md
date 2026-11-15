---
who: Apoorva Ankit
date: 2026-11-15
kind: request
part: part-9-settings
source: said in chat
---

# Request: a request a legal team member raises is theirs from the moment it is raised

The PM's words, as given:

take this in that a request raised by a legal team member is auto assigned to that user

## The plain reading

Legal does not only receive requests; a lawyer or a legal admin may raise one themselves — the
create run already lets them (`who_may` names actor.lawyer and actor.legal-admin). When they do, the
request is theirs. Nobody picks an owner for it, nobody waits in Unassigned for a lawyer to take it,
and no routing rule hands it to somebody else: the person who raised it is the assignee, written as
the request is stored.

A request raised by anybody who is not on the legal team is untouched by this. It is routed as it is
today — the first rule that is on and fits decides the owner, and with no rule fitting it waits
unassigned.

## What this changes

Today every request's owner comes from the routing rules and nothing else
(legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits), and the
run looks at the type, the paper and the conditions on each rule — never at who the submitter is.
A legal member raising their own request gets the same treatment as a business requester: the rules
decide, and if none fits they are left looking at their own request in Unassigned. Her ruling makes
the raiser the owner before the rules are reached.

Putting this in is work the developers owe. Nothing in the deployed run reads whether the submitter
is on the legal team, and the routing that counts since LB-113 runs on the server after the row is
stored, so the place the owner is set and the place the rules run are two different automations.

## What she did not say

- **What else routing does for such a request.** Her words settle the owner and nothing more. The
  deployed routing run, met with an owner that was picked by hand, leaves everything alone — the
  owner, the handling and the due date
  (obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone). Read strictly,
  a request legal raised would come out with an owner and no due date and no handling at all. The
  plain reading is that only the owner is settled and the rest of routing still runs, but she did
  not say so. Asked as
  q.legal-intake-settings-create-request-what-else-routing-gives-a-legal-raised-request.
- **A legal member filing for somebody else.** The create run accepts a submitter who is not the
  caller, so a legal admin can file a request on a business person's behalf and the row records the
  business person as the submitter. Whose request is it then — the legal admin who raised it, or
  nobody, because the submitter is not legal? Her words say the raiser, which would hand legal
  admins every request they file for the business. Asked as
  q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else.
- **Whether a lawyer may then hand it on.** Only a legal admin may assign a request
  (dec.2026-11-02.who-may-change-a-request), so a lawyer who raises one holds it and cannot pass it
  to anyone else; a legal admin can. Nothing here changes who may press Assign — this is the system
  assigning at creation, not a person pressing anything — and she opened nothing about it.
- **Whether the status still reads New.** Nothing here moves it. Routing never moves the status
  (legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status),
  and this does not either, so a request legal raised reads New with its raiser's name beside it
  until they move it.
