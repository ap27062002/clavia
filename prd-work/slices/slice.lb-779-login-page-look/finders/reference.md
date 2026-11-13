---
finder: reference
slice: slice.lb-779-login-page-look
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | The PM's artifact turns both boxes off while a sign-in runs. The code on this branch has stopped doing it | The artifact's submit sets the boxes off until the attempt ends, and the book copied that: the boxes and the button are off. The working tree removed disabled={pending} from the boxes. So the build no longer matches the reference that q.login-page-look approved | proto:handoff/login/Login.html "user.disabled=pw.disabled=true" · pm:answers.md "App Login Page Re-Design" |
| reference.2 | The artifact draws only the username-and-password card. Error clearing, the single sign-on view and switching views have no reference | The artifact clears its banner only on input in its two boxes and on submit. It has no single sign-on buttons, no one-time-code view, no Login via Username and no Back to login. So where the reason sits and when it goes on those views is the code's own choice, not the PM's | proto:handoff/login/Login.html "function clearBanners()" · screen.login.error |
