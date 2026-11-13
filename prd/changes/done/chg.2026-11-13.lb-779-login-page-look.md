---
id: chg.2026-11-13.lb-779-login-page-look
kind: change
title: The sign-in pages are two halves, the brand and an Ask Clavia card (LB-779)
status: done
---

# The sign-in pages are two halves, the brand and an Ask Clavia card (LB-779)

## 1. Why
Atlas LB-779, "App Login Page Re-Design", raised for the PM Apoorva Ankit. Its one comment links PR #593 (the prototype's own sign-in page) and her artifact Clavia Sign-in Pages, which draws the page: on the left a forest photograph with Clavia and the quill, The Legal Brain, a one-line pitch and the two legal words; on the right the quill on paper, Ask Clavia and its tagline, Username* and Password* with an eye, Continue naming an empty box, Signing in… while it runs, the reason above the boxes and a help line. The book had no row for any sign-in page; this note adds them. The ticket's ask is recorded as the answer to q.login-page-look. Where the two legal words open is not known, so they are words with no action, and q.login-legal-links asks the PM. Which ways in the page offers, and what signing in does, are the platform's and do not change. The forgot and new password pages take the frame and, as the developers chose on LB-779, the platform's own words from unify-apps/www (its i18n ForgotPassword.* and UpdatePassword.* strings); what they do is as before. Saumya Pandey and Harshal Baban Kotti took the ticket on 2026-11-13. The build is slice.lb-779-login-page-look. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.login | added | screens/part-1-chat.md | the screen, in the sign-in frame; why: request |
| screen.forgot-password | added | screens/part-1-chat.md | the screen, in the sign-in frame; why: request |
| screen.update-password | added | screens/part-1-chat.md | the screen, in the sign-in frame; why: request |
| screen.login.brand | added | screens/part-1-chat.md | the control; why: request |
| screen.login.title | added | screens/part-1-chat.md | the control; why: request |
| screen.login.error | added | screens/part-1-chat.md | the control; why: request |
| screen.login.username | added | screens/part-1-chat.md | the control; why: request |
| screen.login.password | added | screens/part-1-chat.md | the control; why: request |
| screen.login.show-password | added | screens/part-1-chat.md | the control; why: request |
| screen.login.forgot-password | added | screens/part-1-chat.md | the control; why: request |
| screen.login.continue | added | screens/part-1-chat.md | the control; why: request |
| screen.login.sso | added | screens/part-1-chat.md | the control; why: request |
| screen.login.via-username | added | screens/part-1-chat.md | the control; why: request |
| screen.login.back-to-login | added | screens/part-1-chat.md | the control; why: request |
| screen.login.help | added | screens/part-1-chat.md | the control; why: request |
| screen.forgot-password.username | added | screens/part-1-chat.md | the control; why: request |
| screen.forgot-password.send | added | screens/part-1-chat.md | the control; why: request |
| screen.forgot-password.back-to-login | added | screens/part-1-chat.md | the control; why: request |
| screen.update-password.new-password | added | screens/part-1-chat.md | the control; why: request |
| screen.update-password.confirm-password | added | screens/part-1-chat.md | the control; why: request |
| screen.update-password.update | added | screens/part-1-chat.md | the control; why: request |
| screen.login.k.figures | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.before-first-answer | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.loads-in-pieces | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.speed | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.how-records-open | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.keyboard | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.where-items-show | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.dialogs | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.reason-after-view-switch | reason-after-view-switch | n/a: turning the card to another view, with Login via Username or ← Back to login, clears the reason a refused sign-in showed, so a password refusal never stays over the single sign-on buttons; ← Back to login is off while a sign-in runs, so a refusal always lands on the view that made the try (dec.2026-11-14.login-reason-clears-on-view-switch) |
| screen.login.k.boxes-open-while-signing-in | boxes-open-while-signing-in | n/a: while a sign-in runs the Username and Password boxes are off, as the PM's artifact draws them, and they are on again with what was typed when it ends; after a refusal the cursor is in the Password box, or the Username box on the one-time-code view (dec.2026-11-14.login-boxes-off-while-signing-in) |
| screen.login.k.word-dialog-refusal | word-dialog-refusal | n/a: the sign-in dialog Word opens draws only the card, with no brand half, so its spinner and any reason are in view at the dialog's size (dec.2026-11-14.word-dialog-shows-only-the-card) |
| screen.forgot-password.k.figures | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.before-first-answer | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.loads-in-pieces | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.speed | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.how-records-open | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.keyboard | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.where-items-show | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.dialogs | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.reason-while-typing | reason-while-typing | n/a: on screen.forgot-password and screen.update-password, typing in a box clears the reason a refused call showed, as on the sign-in card; it clears only a reason already shown, never a call still running (dec.2026-11-14.reset-pages-reason-clears-on-typing) |
| screen.update-password.k.figures | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.before-first-answer | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.loads-in-pieces | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.speed | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.how-records-open | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.keyboard | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.where-items-show | added | screens/part-1-chat.md | the screen case; why: request |
| screen.update-password.k.dialogs | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.reason-after-view-switch | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.boxes-open-while-signing-in | added | screens/part-1-chat.md | the screen case; why: request |
| screen.login.k.word-dialog-refusal | added | screens/part-1-chat.md | the screen case; why: request |
| screen.forgot-password.k.reason-while-typing | added | screens/part-1-chat.md | the screen case; why: request |
| q.login-page-look | added | screens/part-1-chat.md | the question, answered from the ticket; why: request |
| q.login-legal-links | added | screens/part-1-chat.md | the question, open: where Privacy and Terms of Service open; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-779-login-page-look
why: LB-779, the sign-in pages redrawn from the PM's artifact
decisions: []
added: [screen.login, screen.forgot-password, screen.update-password, screen.login.brand, screen.login.title, screen.login.error, screen.login.username, screen.login.password, screen.login.show-password, screen.login.forgot-password, screen.login.continue, screen.login.sso, screen.login.via-username, screen.login.back-to-login, screen.login.help, screen.forgot-password.username, screen.forgot-password.send, screen.forgot-password.back-to-login, screen.update-password.new-password, screen.update-password.confirm-password, screen.update-password.update, screen.login.k.figures, screen.login.k.before-first-answer, screen.login.k.loads-in-pieces, screen.login.k.speed, screen.login.k.how-records-open, screen.login.k.keyboard, screen.login.k.where-items-show, screen.login.k.dialogs, screen.forgot-password.k.figures, screen.forgot-password.k.before-first-answer, screen.forgot-password.k.loads-in-pieces, screen.forgot-password.k.speed, screen.forgot-password.k.how-records-open, screen.forgot-password.k.keyboard, screen.forgot-password.k.where-items-show, screen.forgot-password.k.dialogs, screen.update-password.k.figures, screen.update-password.k.before-first-answer, screen.update-password.k.loads-in-pieces, screen.update-password.k.speed, screen.update-password.k.how-records-open, screen.update-password.k.keyboard, screen.update-password.k.where-items-show, screen.update-password.k.dialogs, screen.login.k.reason-after-view-switch, screen.login.k.boxes-open-while-signing-in, screen.login.k.word-dialog-refusal, screen.forgot-password.k.reason-while-typing, q.login-page-look, q.login-legal-links]
changed: []
removed: []
```

### screens/part-1-chat.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.login | The sign-in page | route /login, drawn without the rail. Since Atlas LB-779 it is two halves: on the left the brand, over a photograph of a forest, and on the right one card that holds the sign-in. On a screen 980px wide or less the brand sits above the card. Inside the Word pane the pane's own sign-in screen is drawn instead, after a plain spinner while it loads, and LB-779 does not change it. The sign-in dialog Word opens is this same page with the provider named in its address; it starts that provider at once, and draws only the card, with no brand half, so its spinner and any reason are in view (dec.2026-11-14.word-dialog-shows-only-the-card). Until LB-779 the page was one white card in the middle of a grey page | fe:routes/Login.tsx "export default function Login()" · fe:routes/AuthLayout.tsx "export function AuthLayout({ children, cardOnly }" · fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads" |
| screen.forgot-password | Forgot your password | route /forgot-password, opened by screen.login.forgot-password. Since Atlas LB-779 it sits in the same two halves as screen.login, and its card speaks in the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage): Forgot your password, with Enter your username and we will send a link to reset your password. under it. What it does is as before. Until LB-779 it was a plain card titled Forgot your password?, with Enter your username and we’ll send you reset instructions. | fe:routes/ForgotPassword.tsx "export default function ForgotPassword()" · fe:routes/ForgotPassword.tsx "with the platform's own words" · fe:routes/ForgotPassword.tsx "Enter your username and we will send a link to reset your password." |
| screen.update-password | Update password | route /update-password, where the platform sends a person whose password has to be changed before they go on. Since Atlas LB-779 it sits in the same two halves as screen.login, and its card speaks in the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page): Update password, with Please update your password on first sign-in under it. What it does is as before. Until LB-779 it was a plain card titled Set a new password, with Choose a new password to continue to your account. | fe:routes/UpdatePassword.tsx "export default function UpdatePassword()" · fe:routes/UpdatePassword.tsx "Please update your password on first sign-in" |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.login.brand | Clavia, beside the quill the rail draws; then The Legal Brain, and under it Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request. | the left half of screen.login, screen.forgot-password and screen.update-password, over the photograph | no action: words and a picture only (Atlas LB-779, q.login-page-look). Until LB-779 the pages had no brand at all | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/AuthLayout.tsx "<h1>The Legal Brain</h1>" · proto:src/login.js "el('h1', null, 'The Legal Brain')," |
| screen.login.title | Ask Clavia, under the app's quill drawn on paper, and Your Legal Brain that gets work done under it | the top of the card on screen.login, on every view of it | no action: words only. The quill greets when the card's view opens and then rests, and writes while a sign-in is running; after a sign-in that did not go through it rests rather than greeting again. Turning to another view greets again (q.login-page-look). Until Atlas LB-779 the card said Log in to your account | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "greets on arrival and writes while a sign-in is running" · fe:routes/Login.tsx "failed attempt settles it back to idle rather than greeting again" · proto:src/login.js "'Your Legal Brain that gets work done'" |
| screen.login.error | the platform's own reason, after a warning sign; Sorry, we could not fetch the login details. when the page cannot read how to sign in; No sign-in methods are configured for this application. when the app has none | across the card, under the tagline and above the boxes or the buttons | no action: says why a sign-in did not go through. It goes as soon as the person types in a box again, tries again, or turns the card to another view with screen.login.via-username or screen.login.back-to-login (q.login-page-look, dec.2026-11-14.login-reason-clears-on-view-switch). Until Atlas LB-779 it sat under the boxes, just above Continue, and on the single sign-on view under the buttons | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Sorry, we could not fetch the login details." · fe:routes/AuthLayout.tsx "export function AuthError({ message }" · fe:routes/Login.tsx "Typing again clears what the last attempt said was wrong" |
| screen.login.username | Username*, or the provider's own name for it followed by a star, with Enter your username in the empty box | the first box of the card when the provider takes a password, and the only box when it sends a one-time code | no action: holds what is typed. Continue with it empty, or only spaces, says Enter your username. under the box, puts the cursor in it, and sends nothing (q.login-page-look). It is off while a sign-in runs, and on again with what was typed when it ends; on the one-time-code view, where it is the only box, the cursor is put in it after a refusal (dec.2026-11-14.login-boxes-off-while-signing-in). Until Atlas LB-779 the box was marked as needed, so the browser stopped an empty Continue with its own bubble | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "An empty box is named on Continue" · proto:src/login.js "field('lg-username', 'Username*', 'text', 'Enter your username', 'Enter your username.')" |
| screen.login.password | Password*, with Enter your password in the empty box | the second box of the card, when the provider takes a password | no action: holds what is typed, shown as dots. Continue with it empty says Enter your password. under the box, puts the cursor in it, and sends nothing (q.login-page-look). It is off while a sign-in runs, and on again with what was typed when it ends; after a refusal the cursor is put in it (dec.2026-11-14.login-boxes-off-while-signing-in). Until Atlas LB-779 its empty box showed eight dots, and the browser stopped an empty Continue with its own bubble | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "if (!password) return document.getElementById" · proto:src/login.js "field('lg-password', 'Password*', 'password', 'Enter your password', 'Enter your password.')" |
| screen.login.show-password | Show password, or Hide password once it is shown (the aria-label); an eye, crossed through while the password is shown | the right end of each password box, on screen.login and screen.update-password | no action: shows what was typed, or hides it again. The box had the same control before Atlas LB-779 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/AuthLayout.tsx "aria-label={shown ? 'Hide password' : 'Show password'}" · proto:src/login.js "eye.setAttribute('aria-label', 'Show password');" |
| screen.login.forgot-password | Forgot password? | under the password box, on its left | no action: a link to /forgot-password, opening screen.forgot-password, as before Atlas LB-779. In the prototype it only shows a note (proto:src/login.js "const forgot = el('button', 'lg-forgot', 'Forgot password?');") | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "<Link to=" |
| screen.login.continue | Continue, and Signing in…, with a small pen writing beside it, while the sign-in runs | the foot of the card's form, full width and dark | no action: names an empty box first (screen.login.username, screen.login.password); otherwise asks the platform to sign the person in with what was typed, through the provider the box belongs to, which no action page of this book describes. While it runs the button and the boxes are off and the quill writes, as the PM's artifact draws it; after a refusal the boxes are on again with what was typed, and the cursor is in the Password box, or the Username box on the one-time-code view (dec.2026-11-14.login-boxes-off-while-signing-in). When it goes through the page is replaced by where the person was going; when it does not, screen.login.error says why. Until LB-779 it showed a spinning circle beside Continue instead of Signing in… | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" · proto:src/login.js "go.textContent = 'Signing in…';" · fe:routes/Login.tsx "with the artifact's pen writing beside it while a sign-in runs" |
| screen.login.sso | the provider's own button words, or its name, after its icon | the card of screen.login when the app has single sign-on providers: one button each, the first drawn dark and the others outlined | no action: sends the person to that provider to sign in, and inside the Word pane opens it in an Office dialog, as before Atlas LB-779. They are off while a sign-in runs | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "alt={index > 0}" |
| screen.login.via-username | Login via Username | under the single sign-on buttons, outlined, when the app also takes a username | no action: turns the card to its username view, with the password box when the provider takes one, and clears the reason a refused sign-in showed (dec.2026-11-14.login-reason-clears-on-view-switch). Until Atlas LB-779 it had an envelope beside the words | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Login via Username" |
| screen.login.back-to-login | ← Back to login | the foot of the username view, in the help line's place, when the app also has single sign-on providers | no action: turns the card back to the single sign-on buttons, and clears the reason a refused sign-in showed. It is off while a sign-in runs, as screen.login.via-username is (dec.2026-11-14.login-reason-clears-on-view-switch) | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "function BackToLogin({ onBack, disabled }" |
| screen.login.help | New to Clavia? Ask your legal operations admin for access. | the foot of the card: on the single sign-on view, and on the username view when there is no single sign-on provider | no action: words only; it names nobody and opens nothing. New in Atlas LB-779 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Ask your legal operations admin" · proto:src/login.js "'New to Clavia? Ask your legal operations admin for access.'" |
| screen.forgot-password.username | Username, with Enter your username in the empty box | the one box of screen.forgot-password | no action: holds what is typed. An empty box sends nothing, and the browser's own bubble asks for it | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "No validation on the username field" |
| screen.forgot-password.send | Send Reset Link | under the box, full width and dark, with screen.forgot-password.back-to-login under it | no action: asks the platform to mail a link to reset the password for that username, which no action page of this book describes. It is off while that runs, and keeps its words. Then the card turns to Check your email, with We’ve sent reset instructions to your email., Haven’t received the email? and and If you don’t see the email in your inbox, please check your spam or junk folder. as plain words. A refusal shows the platform's reason above the box, or Couldn’t send reset link when it gives none, until the person types in the box again (dec.2026-11-14.reset-pages-reason-clears-on-typing). The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). Until Atlas LB-779 it said Send reset instructions, and a refusal with no reason showed nothing | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })" · fe:routes/ForgotPassword.tsx "Send Reset Link" · fe:routes/ForgotPassword.tsx "Couldn’t send reset link" |
| screen.forgot-password.back-to-login | Back to Login | under Send Reset Link, a link drawn as an outlined button, and at the foot of the Check your email card, drawn as a dark one | no action: a link to /login, opening screen.login. The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). Until Atlas LB-779 the first card had a Back to login text link instead | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "<Link to=" |
| screen.update-password.new-password | Password, with eight dots in the empty box, and the eye of screen.login.show-password | the first box of screen.update-password | no action: holds what is typed; the list under the boxes ticks each password rule of the app as it is met, and Both passwords match. The label is the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it was labelled New password | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "const unmetRules = rules.filter((rule) => !rule.test(password))" |
| screen.update-password.confirm-password | Confirm Password, with eight dots in the empty box, and the eye of screen.login.show-password | the second box of screen.update-password | no action: holds what is typed, for Both passwords match. The label is the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it was labelled Confirm new password | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "const passwordsMatch = password.length > 0 && password === confirm" |
| screen.update-password.update | Submit | the foot of the card, full width and dark | no action: with a rule not met or the two boxes different, says Your password does not meet the requirements below. or Passwords do not match above the boxes and sends nothing; otherwise asks the platform to set the new password, which no action page of this book describes, and then opens screen.login to sign in again. It is off, and keeps its words, while the call runs. A refusal shows the platform's reason, or Couldn’t update password when it gives none, until the person types in a box again (dec.2026-11-14.reset-pages-reason-clears-on-typing). The words are the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it said Update password, with a spinning circle while it ran; the mismatch said The two passwords do not match., and a refusal with no reason showed nothing | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "<AuthButton pending={busy} disabled={busy}>" · fe:routes/UpdatePassword.tsx "Passwords do not match" · fe:routes/UpdatePassword.tsx "Couldn’t update password" |

```question
id: q.login-page-look
blocks: [screen.login, screen.forgot-password, screen.update-password, screen.login.brand, screen.login.title, screen.login.error, screen.login.username, screen.login.password, screen.login.continue, screen.login.sso, screen.login.via-username, screen.login.help]
ask: The sign-in page is one white card in the middle of a grey page, titled Log in to your account, and the browser stops an empty box with its own bubble. Atlas LB-779 and the PM's artifact Clavia Sign-in Pages draw it in two halves. On the left, a forest photograph with Clavia and the quill, The Legal Brain, the line Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request., and Privacy and Terms of Service. On the right, the quill on paper, Ask Clavia and Your Legal Brain that gets work done; Username* and Password* with a show and hide eye; Continue naming an empty box under it instead of sending; Signing in… while it runs; the reason above the boxes; New to Clavia? Ask your legal operations admin for access. at the foot; and the single sign-on buttons with the first dark and the rest outlined. Should the sign-in page, and the forgot and new password pages around their own cards, look like that?
options: [yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages; keep the single white card]
recommended: yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages
default_if_no_answer: keep the single white card
door: two-way
level: main
who: the PM, Apoorva Ankit, through Atlas LB-779
status: answered
answer: yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages — pm:answers.md "App Login Page Re-Design"
```

```question
id: q.login-legal-links
blocks: [screen.login.brand]
ask: The PM's artifact ends the left half of the sign-in pages with Privacy and Terms of Service. No address is known for either page, so for now the left half leaves them off (Atlas LB-779). Where should each one open?
options: [show them as words with no action until the addresses are given; open each at an address the PM gives; leave them off the page]
recommended: show them as words with no action until the addresses are given
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```

### screens/part-1-chat.md, Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.login.k.figures | figures | n/a: the sign-in page shows no number |
| screen.login.k.before-first-answer | before-first-answer | n/a: until the platform says which ways in the app has, the right half is one spinning circle labelled Loading, and the brand is drawn at once |
| screen.login.k.loads-in-pieces | loads-in-pieces | n/a: one read, the app's sign-in providers, decides the whole card |
| screen.login.k.speed | speed | n/a: no load target is set for the sign-in page; it makes one read before it draws its card |
| screen.login.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.login.k.keyboard | keyboard | n/a: the page has boxes and buttons only, no menu, popover, grid or list; Tab moves through them and Enter presses Continue |
| screen.login.k.where-items-show | where-items-show | n/a: the page shows no list of items; each single sign-on provider is one button, in the order the platform gives them |
| screen.login.k.dialogs | dialogs | n/a: the page opens no dialog of its own; inside the Word pane a single sign-on provider opens in Office's own dialog |
| screen.login.k.reason-after-view-switch | reason-after-view-switch | n/a: turning the card to another view, with Login via Username or ← Back to login, clears the reason a refused sign-in showed, so a password refusal never stays over the single sign-on buttons; ← Back to login is off while a sign-in runs, so a refusal always lands on the view that made the try (dec.2026-11-14.login-reason-clears-on-view-switch) |
| screen.login.k.boxes-open-while-signing-in | boxes-open-while-signing-in | n/a: while a sign-in runs the Username and Password boxes are off, as the PM's artifact draws them, and they are on again with what was typed when it ends; after a refusal the cursor is in the Password box, or the Username box on the one-time-code view (dec.2026-11-14.login-boxes-off-while-signing-in) |
| screen.login.k.word-dialog-refusal | word-dialog-refusal | n/a: the sign-in dialog Word opens draws only the card, with no brand half, so its spinner and any reason are in view at the dialog's size (dec.2026-11-14.word-dialog-shows-only-the-card) |
| screen.forgot-password.k.figures | figures | n/a: the page shows no number |
| screen.forgot-password.k.before-first-answer | before-first-answer | n/a: the page reads nothing before it is drawn |
| screen.forgot-password.k.loads-in-pieces | loads-in-pieces | n/a: the page reads nothing |
| screen.forgot-password.k.speed | speed | n/a: the page makes no read when it opens |
| screen.forgot-password.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.forgot-password.k.keyboard | keyboard | n/a: one box and buttons, no menu, popover, grid or list |
| screen.forgot-password.k.where-items-show | where-items-show | n/a: the page shows no list of items |
| screen.forgot-password.k.dialogs | dialogs | n/a: the page opens no dialog; Check your email replaces the card in place |
| screen.forgot-password.k.reason-while-typing | reason-while-typing | n/a: on screen.forgot-password and screen.update-password, typing in a box clears the reason a refused call showed, as on the sign-in card; it clears only a reason already shown, never a call still running (dec.2026-11-14.reset-pages-reason-clears-on-typing) |
| screen.update-password.k.figures | figures | n/a: the page shows no number; its list of password rules comes from the app's own password policy |
| screen.update-password.k.before-first-answer | before-first-answer | n/a: the card is drawn at once, and Submit stays off until the app's password policy has been read |
| screen.update-password.k.loads-in-pieces | loads-in-pieces | n/a: one read, the app's password policy, fills the list of rules |
| screen.update-password.k.speed | speed | n/a: no load target is set; the page makes one read when it opens |
| screen.update-password.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.update-password.k.keyboard | keyboard | n/a: two boxes and buttons, no menu, popover, grid or list |
| screen.update-password.k.where-items-show | where-items-show | n/a: the list of password rules sits under the two boxes, in the policy's order, with Both passwords match last |
| screen.update-password.k.dialogs | dialogs | n/a: the page opens no dialog |
