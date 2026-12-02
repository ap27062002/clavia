---
finder: code
slice: slice.intake-upload-keeps-file-name
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The uploader answers with rows that do not carry the picked File, and leaves out a file it already holds. | Pairing by name fails, since the name is the cleaned one. | fe:clavia/shared/waitCards.ts "rows are paired by size," | closed: namedAsPicked pairs by size in order through pickedFor, as the Repository already does; a test pairs two files out of order |
| code.2 | The stored file is found by its key or url, which keep the cleaned name. | Renaming the key would break the read of the stored file. | fe:data/intakeActions.ts "source: byUrl ? file.url : file.key!," | closed: only the row's name changes; id, url and key stay as the uploader gave them (test), so source is the stored key |
| code.3 | The New Request form keeps its finished uploads in state and removes them from the uploader by id. | Renaming the row must not lose its id. | fe:clavia/intake/RequestForm.tsx "upload.removeFile(f.id)" | closed: the row is copied with only its name changed, so its id and url stay |
