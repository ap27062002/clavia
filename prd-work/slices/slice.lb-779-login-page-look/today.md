---
slice: slice.lb-779-login-page-look
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-779
made_at: 2026-11-13T18:08:15Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.lb-779-login-page-look
skill_version: git:a264ba28 files:829bc25f
---

# Today: the sign-in pages are two halves, the brand and an Ask Clavia card

Read on branch lb-779-login-redesign. On main the sign-in page at /login is one white card in the middle of a grey
page, titled Log in to your account. Its boxes are marked required, so the browser stops an empty Continue with its own
bubble; the reason a sign-in failed shows under the boxes; Continue shows a spinning circle while it runs, and there is
no help line. Forgot your password? and Set a new password are the same plain card, with Send reset instructions and Update password. On this branch a new frame,
AuthLayout, draws the brand on the left (the forest photograph, Clavia with the rail's quill, The Legal Brain, the pitch
line) and the page's card on the right, and Login, ForgotPassword and
UpdatePassword all sit in it; the last two take the platform's own words from unify-apps/www. The sign-in card is headed by the paper quill, Ask Clavia and its tagline, names an empty
box under it, reads Signing in… with a small pen writing beside it while it runs, and shows the reason above the boxes until the person types again. Which ways in it offers, and how
signing in goes, are unchanged.

## 1. The ask
> App Login Page Re-Design

(Atlas LB-779, for the PM Apoorva Ankit, whose one comment links PR #593, the prototype's sign-in page, and her artifact
Clavia Sign-in Pages; Saumya Pandey and Harshal Baban Kotti took it on 13 Nov 2026.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.login.brand.no-brand-half | rule-differs | screen.login.brand | the sign-in, forgot and new password pages are one white card in the middle of a grey page, with no brand |
| rule-differs:screen.login.title.log-in-card | rule-differs | screen.login.title | the card says Log in to your account; the browser stops an empty box with its own bubble; Continue shows a spinning circle; the reason shows under the boxes; there is no help line |
| rule-differs:screen.forgot-password.plain-card | rule-differs | screen.forgot-password | both pages are one white card in the middle of a grey page, titled Forgot your password? and Set a new password, with Send reset instructions and Update password |

Seeds given to find_touched.py: every screen and control row the book change adds (screen.forgot-password, screen.forgot-password.back-to-login, screen.forgot-password.send, screen.forgot-password.username, screen.login, screen.login.back-to-login, screen.login.brand, screen.login.continue, screen.login.error, screen.login.forgot-password, screen.login.help, screen.login.password, screen.login.show-password, screen.login.sso, screen.login.title, screen.login.username, screen.login.via-username, screen.update-password, screen.update-password.confirm-password, screen.update-password.new-password, screen.update-password.update); the gap rows' own book ids are among them.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.forgot-password | screens/part-1-chat.md | changes | seed | t.15 |
| screen.forgot-password.back-to-login | screens/part-1-chat.md | changes | seed | t.18 |
| screen.forgot-password.send | screens/part-1-chat.md | changes | seed | t.15, t.23 |
| screen.forgot-password.username | screens/part-1-chat.md | changes | seed | t.16 |
| screen.login | screens/part-1-chat.md | changes | seed | t.14, t.24 |
| screen.login.back-to-login | screens/part-1-chat.md | changes | seed | t.12 |
| screen.login.brand | screens/part-1-chat.md | changes | seed | t.01 |
| screen.login.continue | screens/part-1-chat.md | changes | seed | t.09, t.21 |
| screen.login.error | screens/part-1-chat.md | changes | seed | t.04, t.22 |
| screen.login.forgot-password | screens/part-1-chat.md | changes | seed | t.08 |
| screen.login.help | screens/part-1-chat.md | changes | seed | t.13 |
| screen.login.password | screens/part-1-chat.md | changes | seed | t.06 |
| screen.login.show-password | screens/part-1-chat.md | changes | seed | t.07 |
| screen.login.sso | screens/part-1-chat.md | changes | seed | t.10 |
| screen.login.title | screens/part-1-chat.md | changes | seed | t.03, t.25 |
| screen.login.username | screens/part-1-chat.md | changes | seed | t.05 |
| screen.login.via-username | screens/part-1-chat.md | changes | seed | t.11 |
| screen.update-password | screens/part-1-chat.md | changes | seed | t.19 |
| screen.update-password.confirm-password | screens/part-1-chat.md | changes | seed | t.19 |
| screen.update-password.new-password | screens/part-1-chat.md | changes | seed | t.19 |
| screen.update-password.update | screens/part-1-chat.md | changes | seed | t.20 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:routes/AuthLayout.tsx | n/a | n/a | yes | added by reader: the new frame every sign-in page draws: the brand half, the card, the error banner, the boxes with their eye, the buttons |
| fe:routes/auth.css | n/a | n/a | yes | added by reader: the frame's styles, and the brand above the card at 980px wide or less |
| fe:routes/Login.tsx | n/a | n/a | yes | added by reader: the sign-in page's views (single sign-on, password, one-time code), unchanged sign-in logic, the new heading, empty-box messages and help line |
| fe:routes/ForgotPassword.tsx | n/a | n/a | yes | added by reader: Forgot your password and Check your email, in the frame, in the platform's words |
| fe:routes/UpdatePassword.tsx | n/a | n/a | yes | added by reader: Update password, in the frame, in the platform's words |
| fe:App.tsx | n/a | n/a | yes | added by reader: the three routes, unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The sign-in pages draw a left half over the forest photograph, with Clavia beside the rail's quill, The Legal Brain and the pitch line. | screen.login.brand | fe:routes/AuthLayout.tsx "<h1>The Legal Brain</h1>" | yes |
| t.03 | Every view of the card is headed by the paper quill, Ask Clavia and Your Legal Brain that gets work done; the quill greets, then rests, and writes while a sign-in runs. | screen.login.title | fe:routes/Login.tsx "greets on arrival and writes while a sign-in is running" | yes |
| t.04 | The reason a sign-in failed shows in a banner under the tagline, above the boxes or the buttons. | screen.login.error | fe:routes/Login.tsx "Sorry, we could not fetch the login details." | yes |
| t.05 | Continue with an empty username says Enter your username. under the box, puts the cursor in it, and sends nothing. | screen.login.username | fe:routes/Login.tsx "An empty box is named on Continue" | yes |
| t.06 | Continue with an empty password says Enter your password. under the box, puts the cursor in it, and sends nothing. | screen.login.password | fe:routes/Login.tsx "if (!password) return document.getElementById" | yes |
| t.07 | An eye at the right end of a password box shows or hides what was typed, labelled Show password or Hide password. | screen.login.show-password | fe:routes/AuthLayout.tsx "aria-label={shown ? 'Hide password' : 'Show password'}" | yes |
| t.08 | Forgot password? is a link to /forgot-password. | screen.login.forgot-password | fe:routes/Login.tsx "<Link to=" | yes |
| t.09 | Continue reads Signing in… and is off while the sign-in runs; the boxes stay open. | screen.login.continue | fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" | yes |
| t.10 | Each single sign-on provider has one button; the first is dark and the others are outlined. | screen.login.sso | fe:routes/Login.tsx "alt={index > 0}" | yes |
| t.11 | Login via Username, outlined, turns the card to the password view, or the one-time code view when there is no password provider. | screen.login.via-username | fe:routes/Login.tsx "setMode(passwordIdp ? \"password\" : \"otp\")" | yes |
| t.12 | ← Back to login turns the card back to the single sign-on view, and shows only when there are single sign-on providers. | screen.login.back-to-login | fe:routes/Login.tsx "function BackToLogin({ onBack, disabled }" | yes |
| t.13 | The help line New to Clavia? Ask your legal operations admin for access. sits at the foot of the card and opens nothing. | screen.login.help | fe:routes/Login.tsx "Ask your legal operations admin" | yes |
| t.14 | Which ways in the page offers still comes from the app's active identity providers, and the Word pane still draws its own sign-in screen. | screen.login | fe:routes/Login.tsx "if (wordScreen && !isLoading) {" | yes |
| t.15 | Forgot your password sits in the sign-in frame, in the platform's own words, and asks the platform for a reset link, then shows Check your email. | screen.forgot-password | fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })" | yes |
| t.16 | Its username box is passed through as typed, and only an empty box is held back. | screen.forgot-password.username | fe:routes/ForgotPassword.tsx "No validation on the username field" | yes |
| t.18 | Back to Login, a link drawn as a button on both cards, opens /login. | screen.forgot-password.back-to-login | fe:routes/ForgotPassword.tsx "<Link to=" | yes |
| t.19 | Update password sits in the sign-in frame; it sends only when every rule is met and the two boxes match. | screen.update-password | fe:routes/UpdatePassword.tsx "const canSubmit = !isPolicyLoading && unmetRules.length === 0 && passwordsMatch" | yes |
| t.20 | Submit is off while the call runs, a mismatch says Passwords do not match, and a refusal with no reason says Couldn’t update password. | screen.update-password.update | fe:routes/UpdatePassword.tsx "Couldn’t update password" | yes |
| t.21 | While a sign-in runs, Continue shows a small pen writing beside Signing in…. | screen.login.continue | fe:routes/Login.tsx "with the artifact's pen writing beside it while a sign-in runs" | yes |
| t.23 | Send Reset Link is off while the call runs, and a refusal with no reason says Couldn’t send reset link. | screen.forgot-password.send | fe:routes/ForgotPassword.tsx "Couldn’t send reset link" | yes |
| t.24 | Inside the Word pane a plain spinner shows while the page loads, not the two halves. | screen.login | fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads" | yes |
| t.25 | After a sign-in that did not go through, the quill rests instead of greeting again. | screen.login.title | fe:routes/Login.tsx "failed attempt settles it back to idle rather than greeting again" | yes |
| t.22 | Typing in the username or password box clears the reason the last attempt showed. | screen.login.error | fe:routes/Login.tsx "if (loginError) resetLogin();" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the pages store nothing | 0 |
| used-by | grep for AuthLayout, AuthCard, AuthField and auth.css in app/src: only Login, ForgotPassword and UpdatePassword use them. The old ErrorAlert and AuthCard were local to each page. WordSignIn, the Word pane's own sign-in screen, is passed the same providers and handlers as before | 0 |
| history | the pages write no history row | 0 |
| timer | none | 0 |
| shared-code | ClaviaQuill is shared with the rail and the app; the pages use its existing tone and state props and change nothing in it. Button, Input, Label and PasswordInput from components/ui are no longer used here and are unchanged for their other users | 0 |
| copy | grep for Log in to your account in app/src: no other screen shows it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the three pages are one plain card with no brand, the card says Log in to your account, an empty box is stopped by the browser and the reason shows under the boxes; t.01 to t.13 and t.15 to t.25 hold only on this branch. t.14 holds on main too.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

### Follow-up (2026-11-28, LB-1369, short path)
- Asked by Atlas ticket LB-1369 (case qa.ui.part-1-chat-screens.login-loading-providers-held): a person using a screen reader opens /login while the ways in are being read and the spinning circle is not named Loading, as screen.login.k.before-first-answer says.
- Code error, the book is right: `fe:clavia/shared/Ring.tsx` draws the wait as `<span role="status">` with no aria-label, so the sign-in spinner's accessible name is not the one the row asks for; the visible words "Loading…" are what sits beside the ring. `fe:routes/AuthLayout.tsx` `AuthLoading` now passes `ariaLabel="Loading"` through `RingWords`' new optional prop, with the visible "Loading…" left exactly as it was, so nothing moves on screen. Every other `RingWords`/`RingNote` wait keeps today's behaviour (the prop is optional).
- No book row changes: the book already says the right half is one spinning circle labelled Loading. Still the same slice and short path: the same three gap rows, no door word, no stored field.
- Covered by a happy-dom test, `app/src/routes/__tests__/authLoading.dom.test.ts`: it renders Login while the sign-in ways are being read, and asserts the right half holds exactly one `role="status"`, that its `aria-label` is Loading, that its visible words are still "Loading…", and that no input and no Continue are present. It fails on the code before the fix (`expected null to be 'Loading'`) and passes after.
