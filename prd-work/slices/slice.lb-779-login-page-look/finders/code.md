---
finder: code
slice: slice.lb-779-login-page-look
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The username and password boxes are no longer off while a sign-in runs, but the book says they are | screen.login.continue says that while it runs, the boxes and the button are off. The working tree removed disabled={pending} from both AuthFields in PasswordView and OtpView, so only the button is off. A person can edit the boxes while the platform is checking the old values. Typing also calls clearError mid-flight | screen.login.continue · fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" |
| code.2 | A failed attempt's reason follows the person to the other view, and on the single sign-on view nothing clears it but another try | Login.tsx works out errorMessage once in the parent and passes it to every view. The mode switch does not reset login.error. Only PasswordView and OtpView call onEdit (clearError), and SsoView has no box to type in. So a password error stays on the single sign-on buttons after Back to login, and an SSO error shows over empty boxes after Login via Username | fe:routes/Login.tsx "A user switch (Login-via-username / Back-to-login) overrides" · fe:routes/Login.tsx "if (loginError) resetLogin();" · screen.login.error |
| code.3 | The quill greets again each time the card changes view, though the book says it greets once when the page opens | Each view (SsoView, PasswordView, OtpView) mounts its own CardHeading, and hasWorked is that mount's own state. Login via Username or Back to login remounts it and starts a fresh greet. That also happens after a failed try, which the hasWorked fix only covers inside one view | fe:routes/Login.tsx "const [hasWorked, setHasWorked] = React.useState(false);" · screen.login.title |
| code.4 | In the Word sign-in dialog the brand half is 420px tall above the card, so the card is pushed down out of view | The Office dialog is 40% of the screen wide and 60% high, which is under 980px. That stacks the brand above the card with min-height 420px. The plain-spinner exception covers only the pane (!wordDialogIdp()), so in the dialog the Loading spinner and any SSO refusal banner sit under a 420px photograph | fe:word/office.ts "{ height: 60, width: 40, promptBeforeOpen: false }" · fe:routes/auth.css ".lg-brand { min-height: 420px;" · fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads" |
