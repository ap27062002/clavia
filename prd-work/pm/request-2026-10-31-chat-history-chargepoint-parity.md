---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-1-chat
source: said in chat, with screenshots of the rail's History section
---

# Request: the chat History rail and a History page, in complete parity with ChargePoint

The words, as given.

> why chats here are not coming in correct order, should be latest before , take the behavior once in charge point, for this history of charts, as well as the storage structure compared both the places. I want complete parity.

> even when clicking in empty space, the chat panel should expand collapse, and clicking on see all, the history page should open just like chargepoint

> https://chargepoint.matrix-uat.unifyapps.com/a/ua-enterprise-chat/history
> check beehaviour here if not done and then match completely

## What "ChargePoint" means here

The enterprise chat's sidebar (`www` `packages/blocks/src/EnterpriseSearchNavSections`) and its History page at `/a/ua-enterprise-chat/history`, seen live on 2026-10-31.

## Later the same day: chat sharing

> is the complete share functionality implemented. And escaped completely similar to the charge point. Since currently I have like this text where it is written sharing is not lightweight, these choices change browser and all. Haven't you implemented the complete? I want you to complement implement the complete thing similarly to as done in charge point.

(Said about the chat's Share dialog, at `/chat/pb-ses-playbook-q5xwki?case=…`, whose footer reads "Sharing is not live yet: these choices stay in this browser and give nobody access.")

## Answers on chat sharing (asked in chat, 2026-10-31)

- Roles: "Create all 3 (Recommended)": Admin (all + share), Contributor (view, edit, comment), Commenter (view, comment) on chats; Admin is the default, as on ChargePoint.
- Link access: "Offer it (Recommended)": Restricted or Shared via link, as on ChargePoint, knowing a link share opens the chat to every user of the tenant.
- Who shares: "Anyone with share right (Recommended)": the owner, plus anyone given the Admin role on that chat.

## Later the same day: the share flow, all of it, as ChargePoint (said after PR 141 merged)

> Okay, so I have merged the PR, but now I want you to go and completely compare my flow the legal brain flow with the charge point share flow and figure out all the differences that are still pending and also go on fixing them. And why do you need decision from me for them? Is it because of differences in roles and all, or what? Can't you yourself go and check all the roles on charge point since I've already logged in charge point for you?

Read as: what a person the chat is shared with may do follows ChargePoint's enterprise chat
exactly (its roles, its header, its Comments, what a link with no access does), and that choice
is Harshal Kotti's, made here.
