---
finder: code
slice: slice.lb-899-intake-search-words-apart
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The gated read's `where` takes only `{property, filter}` leaves, ANDed; there is no OR group, so one word cannot be matched on "title OR number OR detail" from the browser | a two-word search can look in one field per word only: title, or number for an `RQ-` word; a bare number and detail are not searched for two or more words | be:6ae72a5f6c50a7193ca4b114 "Unsupported filter at position" |
| code.2 | `ICONTAINS` as a `where` leaf was seen to miss a long hyphenated name in another automation | each searched word must be checked live on QA/UAT, including its case | backend/docs/automations/lb-playbook-publish.md "Version 6 also filtered `name ICONTAINS <trimmed name>`" |
| code.3 | Each word is its own server filter; a pasted paragraph would send hundreds | the words are capped at 8 | fe:data/intakeRecords.ts "const MAX_SEARCH_WORDS = 8" |
