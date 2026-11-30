# Cases: slice.lb-1207-gated-submit-names-papers-and-keeps-templates

| case | answer |
|---|---|
| happy path, a file | the submitted line reads "submitted the request with <file name>" (RQ-2798) |
| happy path, a template | templateIds holds the template's key once, one document, line names the template (RQ-2799) |
| empty: no paper | the line stays "submitted the request", templateIds as Create Request stored it (RQ-2800) |
| a paper fails to add | it is not named and its key is not kept; the dialog already names it with its reason (LB-561) |
| files and papers both | files first (Create Request's order), then each paper added |
| a draft submitted by id | only the submit line this run wrote is changed; lines that existed before the run are left (before_ids) |
| the line read or write fails | the step carries on (onError CONTINUE); the request stays submitted with Create Request's words |
| the template key also sent in templateIds | kept once (unique) |
| two people at the same time | each run touches only its own request's rows |
| not allowed | unchanged: the gated run's own refusal runs before any of this |
| linked thing gone (template deleted later) | the key stays on the request; screens already treat a gone template (legal-request.l.templates) |
| part way: requests made before | not rewritten; only new submits get the names and the key |
| history | no new history row; the existing submit row's words change once, in the same run that wrote it |
