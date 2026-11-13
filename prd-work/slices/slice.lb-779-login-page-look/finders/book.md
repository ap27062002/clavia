---
finder: book
slice: slice.lb-779-login-page-look
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | Privacy and Terms of Service ship on all three sign-in pages as two words that open nothing, while q.login-legal-links is still open | LB-779 adds them to the brand half of a legal app's sign-in page. No address is known for either page, so the page goes out with an open question on screen.login.legal-words. Ready point 7 says no open question on the touched pages | q.login-legal-links · screen.login.legal-words |
| book.2 | The book says the Word pane is not changed, but the sign-in window Word opens is this same /login page, now in the new two halves | screen.login says the Word pane keeps its own screen and LB-779 does not change it. A single sign-on click in the pane opens /login?idp= in an Office dialog, which is not the pane's screen. So the dialog gets the brand half and card, and no book row says what it shows | screen.login · screen.login.sso · fe:routes/Login.tsx "The Word sign-in dialog opens this page as /login?idp=" |
| book.3 | No rule says what happens to the reason when the person switches view (Login via Username, or Back to login) | screen.login.error only says the reason goes when the person types in a box again or tries again. The single sign-on view has no box. So a reason from a password try that is carried back to the single sign-on view has no rule for when it goes | screen.login.error · screen.login.via-username · screen.login.back-to-login |
| book.4 | On Forgot your password and Update password, no rule says when a refusal's reason goes | LB-779 adds the fallback reasons Couldn’t send reset link and Couldn’t update password, where a refusal used to show nothing. The sign-in card clears its reason on typing, but these two pages keep theirs while the person types a new username or password. The book is silent on this | screen.forgot-password.send · screen.update-password.update · fe:routes/ForgotPassword.tsx "const serverError = send.isError" |
| book.5 | Two book rows quote code lines that the edit in progress on this branch has removed, so their sources no longer point at the code | Forgot password? and Back to Login were changed from navigate buttons to links in the uncommitted working tree. screen.login.forgot-password still quotes the onClick navigate line, and screen.forgot-password.back-to-login still quotes the toLogin line. Neither line is in the files any more | screen.login.forgot-password · screen.forgot-password.back-to-login |
