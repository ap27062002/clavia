---
finder: code
slice: slice.repository-import-add-files-per-file
status: done
---

# Hard parts found by reading: code

None. `SEND_PART` is a plain constant read by one generic helper (`partsOf`) and one caller
(`RepositoryUploads.tsx`'s `choose`); lowering it from 3 to 1 changes only how many files are in
each part `sendInParts` sends and imports, never the per-part logic itself (which already
handles a part of any size, including one file). No stored shape, no other caller, and no test
assumed a part held more than one file other than by reading `SEND_PART`'s own value.
