---
who: Harshal Kotti
date: 2026-11-19
kind: request
part: part-0-front
source: said in chat while the Clavia Legal app's roles and teams were set up on QA, after the book's Teams × Roles model was compared with the QA app and with how Harvey, Legora and the access-control standards hold it
---

# Request: each person gets a side role and a level role, given by one of six teams

The words as given, in the order they were said:

Currently consider whatever is written in book for this grouping logic. Do not consider that as base, because that too was when it was written. We haven't thought much about that, and now I want to think completely.

I wanted to split my teams into six according to requirement, like legal admin, legal senior, legal junior.

why are they named requesters, admin requester, senior request, junior, rather than shouldn't they call me non-legal junior, non-legal senior, non-legal admins?

Yes, it is guaranteed that inside legal, we will surely have uh, junior, senior, and admin, and also inside non-legal, we would have same.

But don't you think that my current pattern is correct? Because I can have a person with legal, I can have a non-legal role, I can have an admin role. An admin role in legal and non-legal will have similar types of permissions.

Okay, so I am now satisfied with the roles and teams uh, that we have currently. So now I would like to get this implemented um, everywhere in the complete application.

So now I want you to first of all update the PRD. After the PRD is done, make all the changes in the applications.

## What "the roles and teams that we have currently" were, on QA, when this was said

Read back from the Clavia Legal app's own settings on QA (app-7d0745e1e831) on 2026-11-19:

- Two side roles: **Legal access** (`6aff1028c101c8161008b7f9`) and **Non-Legal access** (`6aff1028c101c8161008b7fa`).
- Three level roles: **Admin_Clavia** (`6ae6e7c19bb47a32e2e9219a`), **Senior** (`6ae6e7c1bb03e47586493e1e`) and **Junior** (`6ae6e7c29bb47a32e2e9219b`).
- Six teams, each giving one side role and one level role:
  Legal Admins (`6aff1030c101c8161008b7fb`) → Legal access + Admin_Clavia;
  Legal Seniors (`6aff1030c101c8161008b7fc`) → Legal access + Senior;
  Legal Juniors (`6aff1031c101c8161008b7fd`) → Legal access + Junior;
  Non-Legal Admins (`6aff1031c101c8161008b7fe`) → Non-Legal access + Admin_Clavia;
  Non-Legal Seniors (`6aff1031c101c8161008b7ff`) → Non-Legal access + Senior;
  Non-Legal Juniors (`6aff1032c101c8161008b800`) → Non-Legal access + Junior.
- A person is placed in exactly one of the six teams.
- The share roles Admin, Contributor and Commenter stay roles on one shared item only.
