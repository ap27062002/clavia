---
finder: scale
slice: slice.lb-629-settings-general
status: done
---

# Hard parts found by reading: scale

Read: `limits.md` (75 rows: 0 yes, 1 same file, 74 not shown), then the code around the one same-file row and every read the two touched actions make.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The 120-character cap on names and the 8000-character cap on instructions are enforced only by Legal Brain's writer; the same row is also written by the enterprise chat app's own Settings, whose caps are not in this repo | a name or instructions that app saved past the caps loads into the box, and any edit that keeps it over the cap is refused with "Nothing was saved", so the person cannot fix a value they did not make here; the caps themselves wait on q.settings-app-length-limits | be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json "int limit = field == 'instructions' ? 8000 : 120" · fe:data/userProfile.ts "saves one field at a time when a box loses focus" |

No other row decides anything for this change. The one same-file row, `be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json` line 1168 (200 `legal_document` rows), is DocuSign actions reading one request's documents by `requestId`; save-company does not run it, and the company name is read there from the one settings row. Save Settings reads one settings row keyed `default` (limit 1, the key is unique) and writes the profile row by id; the screen reads the profile row by id (limit 1). The 74 not-shown rows sit in automations no touched action calls.
