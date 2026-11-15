---
slice: slice.legal-repository-import-upload-corner
kind: decision-review
round: 1
reviewer: lb-864-upload-ui (the author; no separate fresh reviewer ran in this pass)
---

# Decision review, round 1: slice.legal-repository-import-upload-corner

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 4 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Quotes opened: pm:request-2026-11-15-repository-upload-corner.md "Cancel: stops processing, closes the
card and shows “Upload cancelled. Nothing was added.”", "Pressing Escape or clicking outside the
window does nothing.", "Upload is blocked", "No message (Recommended)".

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-15.upload-in-the-corner-with-upload-details | yes, files are added only when the batch ends (Import, backend) | yes, Upload is off for a person whose batch runs | yes, Cancel keeps nothing of the batch | no | no | no | no |

The decision is one-way and was made by a person (Hitansh Chandra); this slice reuses it and
decides nothing new. The UI follows it where the prototype differs: Upload details does not close
on Escape or a click outside, and no message shows after a retry.

## Pre-mortem
| outcome | how it goes wrong | what stops it |
|---|---|---|
| dec.2026-11-15.upload-in-the-corner-with-upload-details | Cancel lands while a file's add-files is still on its way, and that file is added after all | Cancel stops later parts and waits for the call on its way before it calls cancel (hp.cancel-while-adding) |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
