---
finder: reference
slice: slice.legal-repository-import-add-from-device
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | the PM's order is: files chosen, then the start message, then progress, then In process rows; the code shows Sending lines first and the message only once every file is sent and Import has answered (d.03) | the PM team is the reference, and the code cannot make an import before the bytes arrive; when the message shows and what its N counts needs the PM | pm:request-2026-11-12-repository.md "Once files are chosen:" · pm:request-2026-11-12-repository.md "A message confirms the upload has started:" |
| reference.2 | the PM says other types cannot be picked; the code still skips and counts a file of another type chosen anyway, with words the PM gave only for a SharePoint or Drive folder | the device chooser cannot fully stop another type, and the skip note's words come from a different source's answer, not this one | pm:request-2026-11-12-repository.md "Other types cannot be picked." · pm:request-2026-11-12-repository.md "show warning remaining files skipped as they" |
| reference.3 | the PM decided no limit on files or size, while the Import reads 5000 imports of a batch and List 500 In process rows, and the PM handed load and cost to the developers | a "no limit" from the reference meets fixed read sizes in the build, with no agreed largest batch to size them to | pm:request-2026-11-12-repository.md "no limit on the number of files" |
| reference.4 | the PM's leave answer keeps the files already sent; the code drops the whole choice (d.04) | the answer is decided by the PM, so the code, not the book, must change, and that change reshapes the add-files call | pm:request-2026-11-12-repository.md "files already sent go on" |

No reference product docs exist for this app (`folders.reference_docs` is null); the PM team's request and answers are the reference, quoted as `pm:`.
