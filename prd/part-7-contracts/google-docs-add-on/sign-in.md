---
id: google-docs-add-on.sign-in
kind: action
thing: google-docs-add-on
verb: domain
title: Sign in to Clavia inside the Google Docs sidebar
feature: feat.contract-review-in-editor.scope.google-docs-playbook
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.sign-in]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Sign in to Clavia inside the Google Docs sidebar

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-sign-in.md](../../answers/google-docs-add-on-sign-in.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person who opened the Clavia sidebar in Google Docs and is not
signed in presses Sign in, signs in to Clavia, and the sidebar shows the Playbook pane. The Word pane
signs in through its own sign-in screen, which uses the login page's own identity providers and calls
(fe:word/WordSignIn.tsx "Signing in is the login page's own (routes/Login.tsx): the same"). Google's
sidebar is a frame inside Google's page, so the same third-party cookie problem Word on the web has
reaches it (prd-work/word-addin/scope.md, task 11). It signs in by a pop-up and a token
(dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token), and a signed-out sidebar shows
the Word pane's sign-in screen (q.google-docs-add-on-sign-in-signed-out-state).

## 2. Rules

#### google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles · Sign in is a pop-up, then a token the add-on keeps
**When** a person presses Sign in in the sidebar and signs in, **the system shall** sign them in to Clavia through a sign-in pop-up, then keep a token for the sidebar's calls that lasts as long as the app's own sign-in, and show the Playbook pane; two presses of Sign in at once give one sign-in, as on the login page.

```rule
id: google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token
questions: []
examples: [google-docs-add-on.sign-in.x.ana-signs-in]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:word/WordSignIn.tsx "Signing in is the login page's own (routes/Login.tsx): the same"
  - pm:answers.md "a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in"
```

#### google-docs-add-on.sign-in.r.a-signed-out-sidebar · A signed-out sidebar shows the Word pane's sign-in screen
**While** the person in the sidebar is not signed in, **the system shall** show the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when a sign-in fails, and no clause cards.

```rule
id: google-docs-add-on.sign-in.r.a-signed-out-sidebar
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.sign-in.x.ana-signs-in, google-docs-add-on.sign-in.x.no-password]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails"
```

#### google-docs-add-on.sign-in.r.signing-out · How a person signs out of the sidebar waits on the PM
**When** a person signed in to the sidebar wants to sign out, **the system shall** sign them out the way the PM settles in q.google-docs-add-on-sign-out: a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token (recommended). Today neither the Word pane nor the Google sidebar has a Sign out; the sidebar forgets its token only when the platform refuses it, and logging out of Clavia on the web did not sign the sidebar out in a live test on 2026-11-27.

```rule
id: google-docs-add-on.sign-in.r.signing-out
ears: event
uses: []
cases: [outside]
states: []
status: unknown
questions: [q.google-docs-add-on-sign-out]
examples: [google-docs-add-on.sign-in.x.ana-signs-out]
proofs: []
sources:
  - pm:answers.md "a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in"
  - fe:gdocs/signIn/sidebarSignIn.ts "ask the add-on to forget it for this Google user, best effort"
```

## 3. Examples

```example
id: google-docs-add-on.sign-in.x.ana-signs-in
rules: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles, google-docs-add-on.sign-in.r.a-signed-out-sidebar]
case: n/a: the main path, not a case
states: []
given:
  - Ana opened the Clavia sidebar beside the Northwind NDA in Google Docs, and is not signed in
when: Ana presses Sign in and signs in to Clavia
then:
  - the sidebar shows the Playbook pane, with the playbooks she may run
  - read back: closing the sidebar and opening it again from the add-on menu shows the Playbook pane, not Sign in
proof: none
```

```example
id: google-docs-add-on.sign-in.x.no-password
rules: [google-docs-add-on.sign-in.r.a-signed-out-sidebar]
case: empty-input
states: []
given:
  - Ana opened the Clavia sidebar and is not signed in
when: Ana presses Sign in and gives no password
then:
  - the sidebar stays on the sign-in screen with the login page's own reason, and shows no clause cards
proof: none
```

```example
id: google-docs-add-on.sign-in.x.ana-signs-out
rules: [google-docs-add-on.sign-in.r.signing-out]
case: outside
states: []
given:
  - Ana is signed in to the Clavia sidebar beside the Northwind NDA, on a shared laptop
when: Ana wants to sign out of the sidebar
then:
  - the way the PM settles in q.google-docs-add-on-sign-out decides it; with the recommended option she picks Sign out in the sidebar's menu, the session ends and the add-on's kept token is cleared
  - read back: closing the sidebar and opening it again from the add-on menu shows Sign in, not the Playbook pane
proof: none
```

## 4. Ripple
None: signing in changes no link.

## 5. People part way through
None: signing in puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.sign-in.k.same-time | same-time | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |
| google-docs-add-on.sign-in.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| google-docs-add-on.sign-in.k.outside | outside | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |
| google-docs-add-on.sign-in.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.sign-in.k.time | time | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |
| google-docs-add-on.sign-in.k.empty-input | empty-input | google-docs-add-on.sign-in.x.no-password |
| google-docs-add-on.sign-in.k.deleted-link | deleted-link | n/a: signing in reads no record of this book; a user taken off the workspace cannot sign in, as on the login page |
| google-docs-add-on.sign-in.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.sign-in.k.input-while-busy | input-while-busy | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |
| google-docs-add-on.sign-in.k.outside-value | outside-value | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |
| google-docs-add-on.sign-in.k.outside-must-not-hold | outside-must-not-hold | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles |

## 7. Screen text that must match
None: nothing is built; the sign-in screen's words are the Word pane's (google-docs-add-on.sign-in.r.a-signed-out-sidebar).

## 8. Open questions

```question
id: q.google-docs-add-on-sign-in-in-the-sidebar
blocks: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles]
ask: How does a person sign in to Clavia inside Google's sidebar? The sidebar is a frame inside Google's page, so browsers that block third-party cookies stop a cookie sign-in there, as on Word on the web (prd-work/word-addin/scope.md, task 11). Each way needs a server change. Another product's Google Docs add-on (Anthropic's Claude for Google Workspace) is said by its help page to show a hosted web app in the sidebar and sign people in with their own account, SSO for companies (read from its help page, not tried); that is evidence, not proof, that our hosted pane can load there. The pop-up and token way holds only if the app's pages may be framed in the sidebar (q.google-docs-add-on-google-may-frame-the-app). How long a sign-in lasts follows the way picked, and two presses of Sign in at once give one sign-in, as on the login page.
options: [a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in; a partitioned cookie (CHIPS) set inside the frame; the Storage Access API, asked for when the sidebar opens]
recommended: a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in"
```

```question
id: q.google-docs-add-on-sign-in-signed-out-state
blocks: [google-docs-add-on.sign-in.r.a-signed-out-sidebar]
ask: What does the sidebar show to a person who is not signed in, and when a sign-in fails?
options: [the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails; a short line, Sign in to Clavia to run a playbook, with one Sign in button that opens the pop-up]
recommended: the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails
default_if_no_answer: the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the Word pane's sign-in screen, Sign in with the login page's identity providers, and the login page's own reason when it fails"
```

```question
id: q.google-docs-add-on-sign-out
blocks: [google-docs-add-on.sign-in.r.signing-out]
ask: Neither the Word pane nor the Google sidebar has a Sign out (app/src/word, app/src/gdocs). The sidebar keeps a token for its calls (q.google-docs-add-on-sign-in-in-the-sidebar) and forgets it only when the platform refuses it (fe:gdocs/signIn/sidebarSignIn.ts "ask the add-on to forget it for this Google user, best effort"). In a live test on 2026-11-27, logging out of Clavia on the web did not sign the Google sidebar out: its kept token stayed valid. Today a tester can sign out only through the browser's DevTools. How does a person sign out of the sidebar?
options: [a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token | no Sign out, as the Word pane | sign out only when the person logs out of Clavia on the web]
recommended: a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token
default_if_no_answer: a Sign out in the sidebar's menu that ends the session and clears the add-on's kept token
door: two-way
level: main
who: [product]
status: open
```
