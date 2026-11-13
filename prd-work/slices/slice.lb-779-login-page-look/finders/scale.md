---
finder: scale
slice: slice.lb-779-login-page-look
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md has one row, fe:routes/auth.css:157 `.lg-pitch { padding-top: 120px; }`. That is a CSS length, not a read limit. The pages make one read each (identity providers, or the password policy) with no paging or page size in this code. The list of single sign-on buttons draws every active provider the platform returns, with no cap.
