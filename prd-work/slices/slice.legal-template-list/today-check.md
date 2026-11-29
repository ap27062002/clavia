---
slice: slice.legal-template-list
kind: today-check
checker: today-checker-templates-list
made_at: 2026-11-29T14:30:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: the Templates list reads a browser seed, and the stored template cannot carry what the list shows

Sample from `check.py --sample`: t.03, t.06, t.07, t.08, t.10, t.11, t.12, t.13, t.14, t.15, t.16, t.17, t.19, t.20, t.21, t.22, t.23, t.24, t.25, t.26, t.27 (21 of 27 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | grepped app/src for legalTemplate, legal_template, 6add09274c0e205463f33859: bindings.ts:36 plus comments in intakeActions.ts:536 and automationTypes.ts:89; gatedReads.ts has no template entry |
| t.06 | yes | yes | yes | _18 is the only version on disk; n_rows maps key, title, kind, version, requestType, description, fields and sorts by title; setup schema is empty (no inputs), includeTotalCount false, no user read; its fixed live=true filter and limit 50 are in t.05 |
| t.07 | yes | yes | yes | legal_template_12.json is the only version; ui:order lists the 9 columns named; live is boolean; no "status" anywhere in the file |
| t.08 | yes | yes | yes | no owner, language, jurisdiction, lastUpdated, createdOn in the schema; kind const is agreement/addendum/order_form/letter; seed has owner: string and updated as an ISO text. Note: the platform's own record createdTime exists on every record (the Intake list sorts by it), outside the schema |
| t.10 | yes | yes | yes | version is one integer column; metadata versioningEnabled false; seed version: number; no reader of published versions in app/src |
| t.11 | yes | yes | yes | grants.configs holds one entry: V to GLOBAL |
| t.12 | yes | yes | yes | store seeds SEED_TEMPLATES; list takes s.templates straight into ListPage with no where; grep role, isLegal, owner ===, share in TemplatesListScreen, templateStore and TemplatesScreen: no hits |
| t.13 | yes | yes | yes | Template.status is 'live' or 'draft' only (DocStatus can draw 'archived', but the template type never carries it) |
| t.14 | yes | yes | yes | tabs = four kindTab entries; ListTable prepends its own All tab; no status tab |
| t.15 | yes | yes | yes | ListPage gets tabs, searchText, defaultSort (no toolbar, controls, where); no filters, group, FilterPop in the file; ListTable itself has no filter or group control |
| t.16 | yes | yes | yes | columns array fixed at 7, Used included, Type (kind) second; ListTable has no chooser, hide or reset |
| t.17 | yes | yes | yes | searchText joins name, kind, owner, description; no onQuery so ListTable filters in memory |
| t.19 | yes | yes | yes | every column has sortValue; no onSortChange, so ListTable sorts the array in memory; status sorts on the raw 'draft'/'live' string |
| t.20 | yes | yes | yes | render `v${t.version}` from the seed number |
| t.21 | yes | yes | yes | fmtDay in shared/cells.tsx:7 is day and short month only; Last updated renders fmtDay(t.updated) |
| t.22 | yes | yes | yes | rowMenu returns the same 4 items for every row and person; remove filters the array with no confirm; DocStatus is a span, not a button |
| t.23 | yes | yes | yes | rowHref /templates/<id>; TemplatePage:128 finds templateId in useTemplateStore |
| t.24 | yes | yes | yes | round 2: the rewrite names both states; ListPage.tsx:529 draws "Nothing matches" with "Try another word, or clear the search." since the list passes no noMatch or noMatchLine; every other empty list shows emptyLabel "No templates yet."; no emptyAction, filters or status tabs exist |
| t.25 | yes | yes | yes | HIDDEN_THIS_PHASE holds /templates; NAV filters it out; ThisPhaseOnly wraps Shell and redirects any inHiddenSection path to "/"; planner.ts links to /templates/... are also redirected |
| t.26 | yes | yes | yes | onNew passed with no condition, so the New Template button always draws; no role test in the file |
| t.27 | yes | yes | yes | RequestForm.tsx:69 and :129 both filter useTemplateStore templates to status 'live' |
