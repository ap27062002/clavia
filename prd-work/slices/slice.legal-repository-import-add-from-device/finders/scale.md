---
finder: scale
slice: slice.legal-repository-import-add-from-device
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the background run that checks a batch reads at most 5000 of its In process imports, one page from offset 0, so in a batch of more than 5000 files the rest are never checked and sit In process until the timer drops them after a day | add-files starts this run for every device upload; the book says any number of files (limits.md line 952) | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "The batch's files still In process" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "Check the batch's files, a few at a time" |
| scale.2 | the card's status reads at most 5000 of the batch's lines, so for a bigger batch "done" and the result ("N added · M not added") are worked out from part of it, and the card can say done while unread files are still checked | the progress card of every device upload polls this read every 3 s (limits.md line 2628) | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "The batch's files" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "done: open == 0 && lines.size() > 0" |
| scale.3 | the list shows at most 500 of the caller's In process rows, so an upload of 600 files shows 500 rows, against "each file its own In process row" | after add-files the app reads every list page again to show the new rows (today t.18); this limit is in List, not in limits.md | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "The caller's files being checked" · legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top |
| scale.4 | each file's check waits in one queue that runs 4 at a time for every upload on the tenant and waits at most 12 hours, and the 6-hourly timer drops an import In process for over a day; a large batch, or one behind another person's, can have files never checked or dropped with no line | each chosen file is one check call through this queue; a second person's batch shares it, and a dropped import leaves the uploader's card with a line that never ends | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "Check it, when its turn comes" · be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json "a file stuck In process for a day" |
