---
slice: slice.lb-1670-versions-list-no-draft-and-dates
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.the-list-held-the-draft-and-read-d-mon-yyyy | S1 | Versions ▸ drew a Draft row above the versions, and every date on the template page read D Mon YYYY with no leading zero, though Vinay Khatri decided on 2026-12-02 (Atlas LB-1670) that the list holds only versions and dates read DD Mon YYYY | fe:clavia/templates/page/versions/versionsEntries.tsx "{seeDraft && <VerRow words=\"Draft\"" | code | book is right: legal-template-version.r.how-many-versions-the-list-reads | n/a | n/a |
