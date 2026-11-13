---
slice: slice.lb-779-login-page-look
kind: decision-review
round: 1
reviewer: decision-reviewer-lb-779-r3fresh
status: done
judged: cb6709e7ca68f0dd0d95fbcce4f9a984bad3dc7595c15dc8df202e3cbb87603f
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.lb-779-login-page-look

A fresh review after the passed one in agreed/decisions-review.2026-11-14 was closed, because dec.2026-11-14.login-boxes-off-while-signing-in gained a searched: list (book check K52). The door tests were answered on the blind copies first.

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 24 |
| two-way doors re-tested | 4 |
| pre-mortems written | 5 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.login-boxes-off-while-signing-in | no, only a disabled prop on 2 boxes and one focus call; nothing is saved | no, no run, queue or member list; an open page keeps its loaded code, and a try in flight already sent its words | no, the boxes keep what was typed | no, the same one sign-in call goes as before | no, nothing paid | no, the same username and password go to the same place; no new data is shown or kept | no, who may sign in does not change; only whether a box takes typing for 1 to 2 seconds |
| dec.2026-11-14.login-reason-clears-on-view-switch | no, the reason is page state only | no, a try still running stays on its view and ends as it would; no queue or members | no, only a shown message goes; nothing stored is erased | no, no new call; Back to login being off sends nothing | no, nothing paid | no, the reason is the platform's words to the person who tried; nothing new shown or kept | no, Back to login off for 1 to 2 seconds is not a right; who may sign in is unchanged |
| dec.2026-11-14.reset-pages-reason-clears-on-typing | no, the reason is the call's error state on the page | no, typing never resets a call in flight, so a reset mail still turns the card to Check your email | no, only a shown message goes | no, the reset mail goes or not exactly as before; typing sends nothing | no, nothing paid | no, nothing new shown or kept | no, nothing about who may reset changes |
| dec.2026-11-14.word-dialog-shows-only-the-card | no, a layout choice in the dialog | no, a dialog already open keeps its frame; nothing is queued | no, nothing erased | no, the same provider redirect as before | no, nothing paid | no, no data shown or sent that was not before; only the brand half is left out | no, who may sign in through the provider is unchanged |

Maker's door tests, read after the rows above: all 7 are no on each of the 4 decisions, the same as the blind rows. No blind yes, so no wrong-door finding. The one yes in the slice (law or privacy, GDPR Art. 13) is on q.login-legal-links, which is a one-way question for the PM with default wait, as it should be.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.word-dialog-shows-only-the-card | unclear | Step 10's Given is "a single sign-on provider that refuses the sign-in". A provider that refuses on its own page never brings a reason back to the dialog's card; the card shows a reason only when the start call fails (fe:routes/Login.tsx "(login.error as { message?: string } \| null)?.message") or the providers cannot be read (fe:routes/Login.tsx "Sorry, we could not fetch the login details."). A tester may set up the wrong refusal. The proof still fails when the pick is not built, through its Loading part ("no forest picture and no brand words"), so it is not weak; the Given should name the start call's refusal. Carried from the closed review (rv2.02 there), still as written. | no | open |
| rv1.02 | dec.2026-11-14.word-dialog-shows-only-the-card | unclear | Step 1 sets aside the dialog opened with a provider id that is not one of the app's providers (fe:routes/Login.tsx "!ssoIdps.some((p: IdentityProvider) => p.id === idp)) return;"): bare buttons, no reason, "a case for another slice". A grep of prd/ and prd-work/ finds it only on this decision page and its blind copy: no case row, finding or question holds it. Out of this choice; it should go to prd-work/findings.md so it is not lost. Carried from the closed review (rv1.05 there). | no | open |

Checked and not a finding:
- Quotes: all 24 found at the words given. pm:answers.md row q.login-page-look holds "her artifact Clavia Sign-in Pages, which draws the page", "Signing in… while it runs", "the reason above the boxes and the help line, on all three pages", "the forgot and new password pages sit in the same frame" and "the pitch line and Privacy and Terms of Service". proto:handoff/login/Login.html lines 216 and 220 set user.disabled=pw.disabled true then false, and move no focus (the cursor claim in step 3 holds). Commit 74414c37 says "the boxes stay enabled while signing in, so focus is not lost on a failure". The Login.tsx, ForgotPassword.tsx, UpdatePassword.tsx, AuthLayout.tsx, auth.css (".lg-brand { min-height: 420px;" inside max-width: 980px) and word/office.ts quotes are all there and say what step 4 says.
- Silent claims (3 decisions): the q.login-page-look row places the reason but says nothing on when it goes on a view switch, on the reset pages, or in the Word dialog; the artifact draws only the web sign-in card. Silent holds.
- Picks land: screen.login.username, .password, .continue, .error, .via-username, .back-to-login, screen.forgot-password.send, screen.update-password.update, screen.login and the four k rows in prd/screens/part-1-chat.md each carry the pick and name the decision. No new link or id use. No clause beyond the chosen option.
- hard-parts.md hp.legal-words-open-nothing now says one-way, default wait (the closed review's rv2.01 is fixed).
- Options and part way: boxes off (left out: refocus the box that had the cursor before the try; does not matter, Password is the retype box and Enter usually comes from it); view switch (left out: keep a reason per view and show it again on return; does not matter, a reason belongs to one try); reset pages (left out: clear on focus rather than on typing; does not matter); Word dialog (left out: brand drawn small, named in may_change_if). Part-way states: a try in flight is covered in each (Back to login off; typing never resets a running call; an open dialog keeps its frame).
- Law: none of the 4 decisions sends, stores or erases personal data; n/a is right. The question's GDPR Art. 13 step is the right law to raise.

## Pre-mortems
- It is 3 months later and dec.2026-11-14.login-boxes-off-while-signing-in failed. The likely reason: a password manager does not refill a box that went off and on, or a person whose username was wrong finds the cursor in the Password box. Guarded? yes: the boxes keep their words, the reason names the cause, Shift+Tab is one step, may_change_if names the password manager, and nothing is stored.
- It is 3 months later and dec.2026-11-14.login-reason-clears-on-view-switch failed. The likely reason: on a slow sign-in a person presses ← Back to login, nothing happens for 1 to 2 seconds, and they think it is broken. Guarded? yes: Login via Username already behaves so, the answer lands on the view that made the try, and step 10's second run tests it.
- It is 3 months later and dec.2026-11-14.reset-pages-reason-clears-on-typing failed. The likely reason: the clear is built as a reset of the mutation on every key, and a person who types while Send Reset Link runs never sees Check your email. Guarded? yes: the reason and the k row say "never a call still running", and step 10's third run catches it.
- It is 3 months later and dec.2026-11-14.word-dialog-shows-only-the-card failed. The likely reason: the tester proved it with a provider that refuses on its own page, saw no card, and passed or failed it on the wrong thing; or a stale provider id shows bare buttons. Guarded? partly: the brand part of the proof holds; rv1.01 and rv1.02 name the rest, not blocking.
- It is 3 months later and q.login-legal-links failed. The likely reason: the PM never answers and the inert Privacy and Terms of Service words ship with LB-779 anyway, and a customer's legal team asks why Privacy opens nothing. Guarded? partly: default is wait and screen.login.legal-words stays not ready, so review-pack shows it; whether LB-779 ships with that row not ready is the PM's call.
