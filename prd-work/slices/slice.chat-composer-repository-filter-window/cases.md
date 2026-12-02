---
slice: slice.chat-composer-repository-filter-window
kind: cases
---

# Cases: slice.chat-composer-repository-filter-window

| case | answer | source |
|---|---|---|
| happy path | chips narrow the list on the server; ticks add documents to the ask | the new rule |
| not allowed | the server lists only documents the person may see, as before (`Legal Repository \| Groups` runs as the caller) | backend/docs/features/chat-input/automations/legal-repository-groups.ts |
| bad input | a modifiedDays other than 0, 7, 30 or 365 answers BAD_INPUT | same file |
| empty input | nothing found: "Nothing matches with these filters." with Clear filters; an empty repository keeps its own line | the new rule |
| too many | past maximumCount the tick is refused with a toast, as before | repositoryPickerModel.ts toggleRow |
| two people at once | read only; nothing is written | n/a |
| fails half way | a failed read shows "The Repository could not be read." and Try again | RepositoryPicker.tsx |
| linked thing gone | a deleted document drops out of the next read; ticks hold only ids | n/a |
| Dictate: no speech service | the mic is not drawn | dictate-an-ask rules |
| Dictate: mic blocked or missing | a popover says why | chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why |
| Dictate: privacy | audio goes to the browser's speech provider; recorded as a one-way door decided by Harshal Kotti, flagged to Apoorva | dec.2026-12-01.dictate-comes-back-and-works |
