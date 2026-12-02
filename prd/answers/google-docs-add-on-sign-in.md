---
id: book.answer-google-docs-add-on-sign-in
kind: generated
title: What happens when someone does this: Sign in to Clavia inside the Google Docs sidebar
status: generated
---

# What happens when: Sign in to Clavia inside the Google Docs sidebar

Action `google-docs-add-on.sign-in`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/sign-in.md](../part-7-contracts/google-docs-add-on/sign-in.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Sign in" on Clavia sidebar in Google Docs (target, no code yet: the sidebar, while nobody is signed in).
- **Where the code starts it:** `screen.google-docs-sidebar.sign-in`.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person who opened the Clavia sidebar in Google Docs and is not
signed in presses Sign in, signs in to Clavia, and the sidebar shows the Playbook pane. The Word pane
signs in through its own sign-in screen, which uses the login page's own identity providers and calls
(fe:word/WordSignIn.tsx "Signing in is the login page's own (routes/Login.tsx): the same"). Google's
sidebar is a frame inside Google's page, so the same third-party cookie problem Word on the web has
reaches it (prd-work/word-addin/scope.md, task 11). It signs in by a pop-up and a token
(dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token), and a signed-out sidebar shows
the Word pane's sign-in screen (q.google-docs-add-on-sign-in-signed-out-state).

(from [part-7-contracts/google-docs-add-on/sign-in.md](../part-7-contracts/google-docs-add-on/sign-in.md))

## 2. Rules it follows

#### google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles · Sign in is a pop-up, then a token the add-on keeps
**When** a person presses Sign in in the sidebar and signs in, **the system shall** sign them in to Clavia through a sign-in pop-up, then keep a token for the sidebar's calls that lasts as long as the app's own sign-in, and show the Playbook pane; two presses of Sign in at once give one sign-in, as on the login page.
- Status: decided.
- Example google-docs-add-on.sign-in.x.ana-signs-in: Given Ana opened the Clavia sidebar beside the Northwind NDA in Google Docs, and is not signed in. When Ana presses Sign in and signs in to Clavia. Then the sidebar shows the Playbook pane, with the playbooks she may run; read back: closing the sidebar and opening it again from the add-on menu shows the Playbook pane, not Sign in.

#### google-docs-add-on.sign-in.r.a-signed-out-sidebar · A signed-out sidebar shows the Word pane's sign-in screen
**While** the person in the sidebar is not signed in, **the system shall** show the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when a sign-in fails, and no clause cards.
- Status: decided.
- Example google-docs-add-on.sign-in.x.ana-signs-in: Given Ana opened the Clavia sidebar beside the Northwind NDA in Google Docs, and is not signed in. When Ana presses Sign in and signs in to Clavia. Then the sidebar shows the Playbook pane, with the playbooks she may run; read back: closing the sidebar and opening it again from the add-on menu shows the Playbook pane, not Sign in.
- Example google-docs-add-on.sign-in.x.no-password: Given Ana opened the Clavia sidebar and is not signed in. When Ana presses Sign in and gives no password. Then the sidebar stays on the sign-in screen with the login page's own reason, and shows no clause cards.

#### google-docs-add-on.sign-in.r.signing-out · How a person signs out of the sidebar waits on the PM
**When** a person signed in to the sidebar wants to sign out, **the system shall** sign them out the way the PM settles in q.google-docs-add-on-sign-out: a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token (recommended). Today neither the Word pane nor the Google sidebar has a Sign out; the sidebar forgets its token only when the platform refuses it, and logging out of Clavia on the web did not sign the sidebar out in a live test on 2026-11-27.
- Status: unknown; open: q.google-docs-add-on-sign-out.
- Example google-docs-add-on.sign-in.x.ana-signs-out: Given Ana is signed in to the Clavia sidebar beside the Northwind NDA, on a shared laptop. When Ana wants to sign out of the sidebar. Then the way the PM settles in q.google-docs-add-on-sign-out decides it; with the recommended option she picks Sign out in the sidebar's menu, the session ends and the add-on's kept token is cleared; read back: closing the sidebar and opening it again from the add-on menu shows Sign in, not the Playbook pane.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: n/a, signing in reads no record of this book; a user taken off the workspace cannot sign in, as on the login page.
- **empty-input**: [google-docs-add-on.sign-in.x.no-password](../part-7-contracts/google-docs-add-on/sign-in.md). Given Ana opened the Clavia sidebar and is not signed in. When Ana presses Sign in and gives no password. Then the sidebar stays on the sign-in screen with the login page's own reason, and shows no clause cards.
- **input-while-busy**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **outside**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **outside-must-not-hold**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **outside-value**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **same-time**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles](../part-7-contracts/google-docs-add-on/sign-in.md) · Sign in is a pop-up, then a token the add-on keeps (decided).
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-sign-in-in-the-sidebar](../part-7-contracts/google-docs-add-on/sign-in.md) (one-way door, answered): How does a person sign in to Clavia inside Google's sidebar? The sidebar is a frame inside Google's page, so browsers that block third-party cookies stop a cookie sign-in there, as on Word on the web (prd-work/word-addin/scope.md, task 11). Each way needs a server change. Another product's Google Docs add-on (Anthropic's Claude for Google Workspace) is said by its help page to show a hosted web app in the sidebar and sign people in with their own account, SSO for companies (read from its help page, not tried); that is evidence, not proof, that our hosted pane can load there. The pop-up and token way holds only if the app's pages may be framed in the sidebar (q.google-docs-add-on-google-may-frame-the-app). How long a sign-in lasts follows the way picked, and two presses of Sign in at once give one sign-in, as on the login page. If no answer: wait.
- [q.google-docs-add-on-sign-in-signed-out-state](../part-7-contracts/google-docs-add-on/sign-in.md) (two-way door, answered): What does the sidebar show to a person who is not signed in, and when a sign-in fails? If no answer: the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails.
- [q.google-docs-add-on-sign-out](../part-7-contracts/google-docs-add-on/sign-in.md) (two-way door, open): Neither the Word pane nor the Google sidebar has a Sign out (app/src/word, app/src/gdocs). The sidebar keeps a token for its calls (q.google-docs-add-on-sign-in-in-the-sidebar) and forgets it only when the platform refuses it (fe:gdocs/signIn/sidebarSignIn.ts "ask the add-on to forget it for this Google user, best effort"). In a live test on 2026-11-27, logging out of Clavia on the web did not sign the Google sidebar out: its kept token stayed valid. Today a tester can sign out only through the browser's DevTools. How does a person sign out of the sidebar? If no answer: a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
