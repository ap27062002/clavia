---
finder: code
slice: slice.lb-868-sign-in-fixes
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The reason is read from the SDK's own error: its `payload` and, failing that, the words between `[UAFetchError]` and the call's address in its message | these are the SDK's names, not its public API; an SDK update can rename them with no error, and the alert would show the raw message again. So `platformReason.ts` carries an `other-package-names:` line and its test reads the installed SDK and fails when a name is gone | fe:routes/platformReason.ts "other-package-names: @unifyapps/app-builder-sdk [UAFetchError] payload errorMessage" · fe:routes/platformReason.test.ts "the installed SDK still builds its error this way" |
| code.2 | The Word pane draws Login's message through `signInErrorText`, which turns a password refusal into its own words by matching words like invalid or password | the fix is at Login's root, so the pane gets the clean reason too; its password match still holds on the clean words, and a non-password refusal no longer shows the address | fe:word/WordSignIn.tsx "export function signInErrorText(message: string \| undefined, kind: 'password' \| 'otp' \| 'sso')" · fe:routes/Login.tsx "platformReason(login.error)" |
| code.3 | Until the password policy is read, the page holds a fallback set of rules | the Submit text names the rules not met; with the fallback set it could name a rule the app does not have. Submit stays off until the policy is read, so the text always comes from the real policy | fe:routes/UpdatePassword.tsx "const canSubmit = !isPolicyLoading && unmetRules.length === 0 && passwordsMatch" |
| code.4 | The policy's server-only rules (common passwords, the person's own name) were never listed and are checked only by the platform | they reach the person only as the platform's refusal, which this change now shows in its words alone, so the refusal is readable where the list never covered it | fe:routes/UpdatePassword.tsx "platformReason(update.error, 'Couldn’t update password')" |
| code.5 | The same raw message showed on Forgot your password's refusal | one helper serves all three sign-in pages, so no page keeps its own copy of the rule | fe:routes/ForgotPassword.tsx "platformReason(send.error, 'Couldn’t send reset link')" |
| code.6 | The helper reads the reason out of the SDK's wrapper and returns whatever is between the brackets, so the SDK's own filler and the browser's fetch words count as the platform's reason | for LB-1250 the reason must be refused when the platform gave none; the wrapper's text cannot be told from a real reason by presence alone, so the helper needs a test for the SDK's real words, not the empty reason it never produces | fe:routes/platformReason.ts "const NO_REASON = /^(failed to fetch" · fe:routes/platformReason.test.ts "the installed SDK still builds its error this way" |
