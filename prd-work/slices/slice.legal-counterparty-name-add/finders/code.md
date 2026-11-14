---
finder: code
slice: slice.legal-counterparty-name-add
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The backend counterparty op in n_plan returns a hard error when the value it receives is blank after trimming: it returns an error asking the person to enter a counterparty name. The book's spaces-around-a-name rule says a blank name adds nothing, a silent no-op not an error. | this slice wires the frontend field this op serves; only the frontend's own trim guard keeps a user from ever reaching the backend's error path today, since nothing calls this op from the UI yet | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "return out(error: 'Enter a counterparty name.')" |
| code.2 | n_nameW (the step that writes the new name row) has fallbackMode CONTINUE: if the name write fails, the run still reports success and the document's own field saved. | this matches the book's already-decided a-failed-add-leaves-the-record-saved rule word for word; it is not a new fault of this change and that rule is not one this slice changes | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "fallbackMode": "CONTINUE" |
| code.3 | n_names (the step that reads the stored names n_plan compares against) reads at most 5000 rows in one page, with no further page fetched. | the exact-match check in n_plan only ever sees this one page, so a company whose stored counterparty list grows past 5000 distinct names would have later comparisons run against an incomplete list | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "limit": 5000 |
| code.4 | legal-intake-settings.legal-intake-create-request (the Create Request automation, id 6adca356a9322f77ca4a336b, version 24 per inventory.json) writes only legal_activity, legal_intake_settings and legal_request; its two sub-calls (Legal Document \| Add, Legal Intake \| Show Request) write legal_document/legal_activity/legal_request and e_artifact_detail/legal_request. None writes legal_counterparty_name. | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, one of this slice's own changed rows, says the name joins the list on this exact automation's submit; the rule is not built on this path, even though the Repository side (set-counterparty, via the Update automation) is | prd-work/inventory.json "writes": ["legal_activity", "legal_intake_settings", "legal_request"] for automation 6adca356a9322f77ca4a336b |

No row for prompts 7, 9, 11: no history row is written on either path, matching the book; there is only one write path for a counterparty name per starter, not a kind list; and nothing on this path is a trigger or timer.
