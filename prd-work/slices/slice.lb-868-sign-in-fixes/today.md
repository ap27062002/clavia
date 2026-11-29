---
slice: slice.lb-868-sign-in-fixes
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-868
made_at: 2026-11-15T20:02:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.lb-868-sign-in-fixes
skill_version: git:c887d863 files:882d9a07
---

# Today: the sign-in reason is the platform's words only, and Update password lists nothing under its boxes

Read on branch lb-868-login-ui. On main a refused sign-in shows the SDK's whole message, for example
[UAFetchError] Invalid username or password, then the address of the call and its id; Send Reset Link and Submit
show the same kind of message. On main the list under the boxes of Update password ticks each rule of the app's
password policy, then Both passwords match, and Submit with a rule not met says Your password does not meet the
requirements below. On this branch one helper, platformReason, takes the platform's own reason out of the failed
call for all three pages, nothing is listed under the boxes, and Submit names each rule not met.

## 1. The ask
> remove these three lines while we are updating the password

> the login error is also displayed wrongly

(Atlas LB-868, "Login Page | UI Issues", for the PM Apoorva Ankit, two comments on 15 Nov 2026 with pictures of the
Update password list and of the sign-in reason; the description is empty; held by Harshal Baban Kotti and Apoorva
Ankit.) The first is a book change, answered as q.update-password-rule-lines. The second is a code error: the book
row screen.login.error already said the platform's own reason, and the code showed the SDK's whole message; the
refusals of Send Reset Link and Submit had the same miss. No proof row asked for the reason's exact words, so
write-proofs and prove let it through.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.login.error.wrapped-message | rule-differs | screen.login.error | the reason shows the SDK's whole message: [UAFetchError] Invalid username or password, then the address of the call and its id; Send Reset Link and Submit show the same kind of message |
| rule-differs:screen.update-password.new-password.rule-list | rule-differs | screen.update-password.new-password | the list ticks each rule of the app's password policy, At least 8 characters, One uppercase letter (A-Z), One special character (!@#$%^), then Both passwords match; Submit with a rule not met says Your password does not meet the requirements below. |

Seeds given to find_touched.py: every row the book change changes (screen.login.error, screen.forgot-password.send, screen.update-password.new-password, screen.update-password.update, screen.update-password.k.figures, screen.update-password.k.loads-in-pieces, screen.update-password.k.where-items-show); the gap rows' own book ids are among them.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.login.error | screens/part-1-chat.md | changes | seed | t.01, t.02, t.03, t.11 |
| screen.forgot-password.send | screens/part-1-chat.md | changes | seed | t.04 |
| screen.update-password.new-password | screens/part-1-chat.md | changes | seed | t.06 |
| screen.update-password.update | screens/part-1-chat.md | changes | seed | t.05, t.08, t.09 |
| screen.update-password.k.figures | screens/part-1-chat.md | changes | seed | t.07 |
| screen.update-password.k.loads-in-pieces | screens/part-1-chat.md | changes | seed | t.10 |
| screen.update-password.k.where-items-show | screens/part-1-chat.md | changes | seed | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:routes/platformReason.ts | n/a | n/a | yes | added by reader: the new helper that takes the platform's own reason out of a failed sign-in, reset or update call |
| fe:routes/Login.tsx | n/a | n/a | yes | added by reader: the sign-in reason, now through the helper, and handed to the Word pane's screen |
| fe:routes/ForgotPassword.tsx | n/a | n/a | yes | added by reader: Send Reset Link's refusal, now through the helper |
| fe:routes/UpdatePassword.tsx | n/a | n/a | yes | added by reader: the list under the boxes, the words for a rule not met, and Submit's refusal through the helper |
| fe:word/WordSignIn.tsx | n/a | n/a | yes | added by reader: the Word pane's own sign-in screen, which shows the reason Login hands it, unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The sign-in reason is worked out by platformReason from the failed sign-in call. | screen.login.error | fe:routes/Login.tsx "platformReason(login.error) ?? dialogError" | yes |
| t.02 | platformReason first takes the reason the platform sent with the error, its errorMessage or message. | screen.login.error | fe:routes/platformReason.ts "const said = payload?.errorMessage ?? payload?.message" | yes |
| t.03 | Otherwise it cuts the reason out of the SDK's message, dropping [UAFetchError], the address of the call and its id. | screen.login.error | fe:routes/platformReason.ts "const reason = wrapped ? wrapped[1] : message" | yes |
| t.04 | Send Reset Link's refusal shows the platform's reason through the same helper, or Couldn’t send reset link. | screen.forgot-password.send | fe:routes/ForgotPassword.tsx "platformReason(send.error, 'Couldn’t send reset link')" | yes |
| t.05 | Submit's refusal on Update password shows the platform's reason through the same helper, or Couldn’t update password. | screen.update-password.update | fe:routes/UpdatePassword.tsx "platformReason(update.error, 'Couldn’t update password')" | yes |
| t.06 | Nothing is listed under the boxes of Update password. | screen.update-password.new-password | fe:routes/UpdatePassword.tsx "no checklist under the boxes (LB-868)" | yes |
| t.07 | The rules of the app's password policy are still checked against what is typed. | screen.update-password.k.figures | fe:routes/UpdatePassword.tsx "const unmetRules = rules.filter((rule) => !rule.test(password))" | yes |
| t.08 | Submit with a rule not met says Your password needs, then the rules not met joined by commas, and sends nothing. | screen.update-password.update | fe:routes/UpdatePassword.tsx "Your password needs ${said.join" | yes |
| t.09 | Each rule not met is named as the list used to label it, with its first letter lower case. | screen.update-password.update | fe:routes/UpdatePassword.tsx "rule.label.charAt(0).toLowerCase() + rule.label.slice(1)" | yes |
| t.10 | The policy's notes, when there are any, show as one line under the list. | screen.update-password.k.loads-in-pieces | fe:routes/UpdatePassword.tsx "notes.length > 0 &&" | yes |
| t.11 | The Word pane's own sign-in screen is handed the same reason, and shows it unless it reads as a wrong password. | screen.login.error | fe:word/WordSignIn.tsx "signInErrorText(error, lastKind)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the pages store nothing | 0 |
| used-by | grep for platformReason in app/src: only Login, ForgotPassword, UpdatePassword and its own test use it. WordSignIn is passed Login's errorMessage as before | 0 |
| history | the pages write no history row | 0 |
| timer | none | 0 |
| shared-code | usePasswordPolicy in lib/passwordPolicy is read as before and not changed; AuthError and AuthLayout are not changed | 0 |
| copy | grep for "does not meet the requirements below" in app/src: no screen shows it any more | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the sign-in, reset and update refusals show the SDK's whole message, and the Update password list holds every rule of the policy; t.01 to t.11 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
