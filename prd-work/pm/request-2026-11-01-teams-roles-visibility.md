---
who: Apoorva Ankit
date: 2026-11-01
kind: request
part: part-4-requests
source: said in chat, giving the teams-and-roles model and the per-role visibility of requests, messages and comments
---

# Request: Teams × Roles, and what each may see of requests, messages and comments

The PM's words, as given, in order.

I want to align with the activity of the request
now we have these roles now made
Teams > Legal , Non - Legal
Roles > Admin , Senior , Junior
Admin > view all requests , raise request , see all the things inside
Senior > View their requests and their junior requests , raise request , see all the things inside of their and their junior / reportee
Junior > view only their requests , raise request
Legal > legal view , no per doc access
Non-legal >> requester view , can access activity reply , take part in convo

log these in as well and now i want to see the comments that a person with specific roles can see
junir legal and legal admin can see all the comments whereas in non legal teams see the requester
view which has messages column in them in that they can see all the tagged items of them in request
as well as comments in the doc , now a junior non legal can see only their messages of request and
comments as well as a senior non legal can see all the messages of them tasgged and the comments
they are tagged and all can post their replied respectively

during their replies they can also mention anyone from the deal team and thus the receiver acc to
their role can see the messages if someone is tagged outside the deal team the non legal cannot do
that but when someone from legal tag someone outside the deal team they get a alert to add them the
deal tem then they can add

## What this says, read plainly

**The model is a matrix: Team × Role.** Teams are Legal and Non-Legal. Roles are Admin, Senior and
Junior, and a Senior has reportees (juniors who report to them).

**Request visibility, by role:**
- Admin: every request, may raise one, sees everything inside.
- Senior: their own requests and their reportees' requests, may raise one, sees everything inside
  their own and their reportees'.
- Junior: only their own requests, may raise one.

**Team overlays:**
- Legal: the legal view; no per-document access control (a legal member who can see the request
  sees its documents).
- Non-Legal: the requester view; can read and reply on the activity, take part in the conversation.

**Comment and message visibility:**
- Legal (admin and junior named; senior read as included — see the inference note): all comments.
- Non-Legal: the requester view's messages column — items where they are tagged on the request, and
  comments in the doc where they are tagged.
- Junior Non-Legal: only their own messages and comments.
- Senior Non-Legal: all messages and comments where they are tagged.
- Everyone may post replies to what they can see.

**Mentions:**
- A reply may mention anyone on the deal team; the person mentioned sees it according to their role.
- Non-Legal may NOT tag someone outside the deal team.
- Legal tagging someone outside the deal team gets an alert offering to add that person to the deal
  team, and may add them — the tag lands once they are on the team.

## How this relates to what is already answered

This **extends** `pm:answers.md:110` (2026-10-31, "a person who is a requester, the attorney, deal
team / stakeholders are the only ones who would be able to see the request row — no complexity") —
that answer says who is *on* a request; today's words add the role layer above it: Admin sees all
requests regardless, and a Senior additionally sees their reportees' requests. It does not reverse
the 2026-10-31 answer; it widens it in two named directions.

It is consistent with `pm:answers.md:113` (deal team changed by legal and the assignee only): the
mention-alert flow is a legal member adding to the deal team, which that answer already permits.

It refines the 2026-10-30 mention ruling (a mention grants the requester sight of a comment and a
reply): the per-role rows above say exactly who sees what when mentioned.

## What the PM did not say, and must not be read into this

- **Senior Legal's comment visibility is inferred, not stated.** The words name "junior legal and
  legal admin can see all the comments"; senior legal is read as included because every narrower
  reading is absurd (a senior seeing less than their junior). Inference marked on the row.
- **What a reporting line IS is not said** — whether a junior reports to one named senior, or every
  senior in a team sees every junior in that team. Put to the PM as a question, not resolved.
- Nothing here maps these roles onto the platform's stored roles (`admin` / `lawyer` today) or the
  spec §14.4 teams (Admin / Lawyer / Member) — the mapping is the developers' once the model is
  settled.
- Nothing here changes who may delete, approve, or send for signature.
