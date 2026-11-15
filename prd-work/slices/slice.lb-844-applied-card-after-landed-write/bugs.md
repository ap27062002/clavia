---
slice: slice.lb-844-applied-card-after-landed-write
kind: bugs
---

# Bugs: slice.lb-844-applied-card-after-landed-write

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.word-add-in-landed-write-shown-failed | dev-loop | in the Word add-in, a write that had already landed could still end the card on Failed when a later closing step (font fix-up, Track Changes put-back) failed | request | code | book is right: legal-document.apply-suggestion.r.apply-writes-into-the-live-document; missed by write-proofs feature mode: no proof made Word fail after the write had landed | n/a | todo.987733 |
