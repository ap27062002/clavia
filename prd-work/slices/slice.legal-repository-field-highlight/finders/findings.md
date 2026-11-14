---
finder: findings
slice: slice.legal-repository-field-highlight
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. `prd-work/findings.md` has 21 lines mentioning "repository"; none name the highlight-on-click
rule, `closeTo`, `textHighlight`, or the custom-field click behaviour this slice touches. The one
close-sounding line, `f.2026-11-14-extractor-stores-date-field-as-text`, is about a custom field's
`kind` being stored wrong (text instead of date), which changes which editor renders
(`CustomTextField` vs `CustomDateField`) — it does not touch `highlight` or `sourceSentence`, so it
does not apply here (findings:findings.md "the details page opens it as a plain text box
(`CustomTextField`) rather than the calendar (`CustomDateField`)").
