---
finder: scale
slice: slice.repository-upload-progress-close
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | whether a closed card comes back, and whether Close hides or drops, both follow the status read's "done", which is worked out from at most 5000 of the batch's lines; in a bigger batch the card can turn done while unread files are still checked, so Close drops (and acks) early | limits.md lists no limit in the cited app files, but the hidden card's poll calls status, whose read of the batch is one page of 5000 from offset 0 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "The batch's files" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "done: open == 0 && lines.size() > 0" |
