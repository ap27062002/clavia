---
slice: slice.lb-779-login-page-look
round: 1
status: done
checked: [screen.login.k.reason-after-view-switch]
skill_version: git:a264ba28 files:829bc25f
---

# Review of cases: slice.lb-779-login-page-look

Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way row). Rows a `no one is part way through` line names: none (section 1 has no such line). Sample: sections 3 to 6 have no rows; section 7 has 4 rows that are not one-way, fewer than 5, so number 1 was checked (screen.login.k.reason-after-view-switch).

What was checked for screen.login.k.reason-after-view-switch:
- Source: the override state is set by the switch alone (fe:routes/Login.tsx "const [override, setMode] = React.useState<Mode | null>(null);"), and the reset runs only from clearError, which only the username views call on typing (fe:routes/Login.tsx "if (loginError) resetLogin();"). The single sign-on view takes no onEdit. The reason holds after the change.
- Book: screen.login.error says the reason goes when the person types or tries again, and says nothing about a view switch, so `keep` with q.login-reason-after-view-switch open is right.
- Door: words on a screen only; nothing sent, stored or deleted, nobody part way through. two-way holds.
- Given/When/Then tried: a person presses Continue, then Back to login while the sign-in still runs. Back to login is not set off while pending, so the card turns to the single sign-on view and the refusal lands there. The row's answer (the reason stays over the single sign-on buttons until the next try) covers that end state, so the row holds; the note below only asks that the question name it.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | screen.login.k.reason-after-view-switch | unclear | fe:routes/Login.tsx "<button type=\"button\" onClick={onBack} className=\"lg-link center\">" Back to login has no disabled while a sign-in runs (Login via Username has disabled={pending}), so a person can turn to the single sign-on view mid-try and the refusal arrives there. The answer still holds; q.login-reason-after-view-switch could say the switch can also happen during a try | no | open |
