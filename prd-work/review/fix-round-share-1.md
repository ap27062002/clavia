# Fix round after review round 1 (Repository Share)

Source: prd-work/review/round-share-1.md. Fixed by the coordinating session, 2026-11-15.

| finding | blocking | what was done |
|---|---|---|
| rs1.01 | yes | r.every-call-is-checked-at-the-server checks access and level, not only a Legal role |
| rs1.02 | yes | the who-may rows of the set-* pages, delete and legal-repository-field.edit point at r.viewer-and-editor, the download pages at r.access-by-source-and-share; the four "any Legal user/role may" sentences say "an Editor of the document" |
| rs1.03 | yes | 32 "who sees it" cells of edit and delete controls say Editors only, and that a Viewer sees plain values and no Delete |
| rs1.04 | yes | an Editor's delete is marked `ours: yes` under r.viewer-and-editor |
| rs1.05 | yes | r.a-document-has-its-own-address opens only for people who may see the document; others are told so |
| rs1.06 | no | kept the reading; the PM is asked to confirm it in chat |
| rs1.07 | yes | two ways in: the higher level wins, and Remove access takes off only the Share entry (`ours: yes`) |
| rs1.08 | no | open: removing oneself, a shared user who loses the Legal role; left for the edge pass |
| rs1.09 | no | open: People with access (n) counts the people listed; left for the edge pass |
| rs1.10 | no | open: the keys rule does not name the Share dialog; left for the edge pass |
| rs1.11 | no | open: the dialog's normal, empty and error lines; left for the edge pass |
