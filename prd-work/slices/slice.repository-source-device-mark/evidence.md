---
slice: slice.repository-source-device-mark
kind: evidence
ticket: LB-924
---

# Evidence: Device upload shows the design's laptop

Run 2026-11-19 against UAT (orbit.uat.unifyapps.com) through the local dev server on branch
fix/lb-924-device-upload-laptop-icon, signed in as vinayqa (Legal), window 1440x900. Live backend,
no mock or demo data. Screenshots are on Atlas LB-924, not in git.

Expected mark: `<rect x="4" y="5" width="16" height="11" rx="1.8">` + `<path d="M2.5 19.5h19">`,
viewBox 0 0 24 24, stroke 1.7 (the linked design's `srcUp`).

Row: proof.repository-status-and-source-show-their-icons, its Device upload part only (the
SharePoint, Google Drive, Clavia and Status marks are unchanged by this PR and were not re-run).

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| proof.repository-status-and-source-show-their-icons (Source cell) | /repository | each Device upload Source cell draws the laptop before "Device upload" | 50 cells read "Device upload", each `.rp-src-up` holds the rect and base line above, 15x15, rgb(107, 104, 98); no source mark holds the arrow path `M12 15.5` | pass | Atlas LB-924, lb924-list.png |
| proof.repository-status-and-source-show-their-icons (Source chip) | /repository, Source chip open | the menu's Device upload option draws the laptop | "Device upload 68", its mark holds the rect and base line above | pass | Atlas LB-924, lb924-chip.png |
| proof.repository-status-and-source-show-their-icons (details page) | /repository/e_6af82347746b8e003d2d024f | the Source field draws the laptop before "Device upload" | Source "Device upload", its mark holds the rect and base line above | pass | Atlas LB-924, lb924-details.png |

Unit: `app/src/clavia/repository/marks.test.ts`, "the Device upload mark": 3 cases, failed on
origin/main (3 failed), pass on this branch. `vitest run src/clavia/repository/`: 25 files, 223 pass.

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: the mark is fixed markup chosen by the source key; it reads no stored id that can be empty | — | — | — | n/a |
| selector | none: no page control changes which mark a source draws; the Source chip only filters rows, and its own menu was run above | — | — | — | n/a |
