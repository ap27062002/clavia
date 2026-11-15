---
slice: slice.lb-868-sign-in-fixes
kind: today-check
checker: today-checker-lb-868
made_at: 2026-11-15T20:03:27Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: the sign-in reason is the platform's words only, and Update password lists nothing under its boxes

Sample from `check.py --sample`: t.02, t.04, t.09 (3 of 11 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | app/src/routes/platformReason.ts line 9 reads payload.errorMessage then payload.message, and line 10 returns it trimmed when it is a non-empty string, before any cutting of the SDK message (lines 11 to 13) |
| t.04 | yes | yes | yes | app/src/routes/ForgotPassword.tsx line 20 sets serverError from platformReason with the fallback Couldn’t send reset link only when send.isError, and AuthError shows it on both the enter step and the sent step (Resend email) |
| t.09 | yes | yes | yes | app/src/routes/UpdatePassword.tsx line 26 in unmetRulesText lowers the first letter of each unmet rule.label, the labels come from usePasswordPolicy rules in lib/passwordPolicy.ts, and line 48 uses it only after a submit with unmet rules |
