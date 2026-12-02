---
finder: code
slice: slice.lb-1302-playbook-tab-runs-from-the-row
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The line the rule used to ask for is still drawn, but for another state: a playbook opened to read, with nothing scored and nothing running. | A build that keeps Run on every row and also keeps the line for the pick step (as the Google Docs sidebar row says, "under the picked playbook") would still read as the step the ticket removes. | fe:review/PlaybookReviewScreen.tsx "isNotRunYet && !session.runFailure" | closed: the rule now names the drawn state as a playbook on show with nothing scored, and the two proof rows read the row's Run and the absence of a step before it |
| code.2 | Pressing a row's Run on a playbook that was already reviewed shows that playbook's run instead of starting one. | The rule's "Run starts that playbook's run at once" would be false for a reviewed playbook. | fe:review/session/runGate.ts "return isReviewed ? 'show' : 'start'" | closed: the screen row screen.request-doc-playbook.choose-playbook lets the reviewed playbook's own row show View instead, and the rule's words are about starting a run from the row |
