# Findings

Every bug, gap, doubt and open choice found while building the app. One finding is one bullet.
A person reviews them. Nothing here is deleted: a finding is marked closed and moved to `closed/`.

## Files

| File | Holds |
|---|---|
| `for-the-owner.md` | one-way doors, scope choices, places where two sources disagree |
| `part-<n>-<name>.md` | findings about one book part |
| `code-quality.md` | repeated or tangled code that changes no behaviour |
| `unsorted.md` | findings not placed in a part yet |
| `logs/` | long run logs, kept word for word |
| `closed/` | closed findings, same file names |

## One finding

    - **<word>** F-<yyyy-mm-dd>-<6 digits> · <what, in one or two sentences> (<owners or notes file>)

- `<word>`: bug, gap, mismatch, privacy, access, stale, book-error, code-quality, log.
- The id: never write it by hand. Run `python3 <plugin>/scripts/add_finding.py --findings <this folder>
  --file <file name> --word <word> --what "<what>"`. It makes the id from the finding's own words, so
  two branches do not pick the same one, and it prints the id. The PR check refuses an id used twice.
- Old ids that are used twice stay as they are, because other files cite them. Never renumber one.
- `log` and `code-quality` bullets are not seeded as gaps; the other words are.
- Put the detail (quotes, steps) in a sub-bullet or a notes file, not in the first line.

## Closing

Add ` (closed <yyyy-mm-dd>: <commit sha or ticket key>)` to the first line and move the bullet to
`closed/<same file name>`. The commit or ticket must name the finding's id. lead-loop's
`close_findings.py` refuses a close without that proof, and a close of an id on more than one open
bullet. A person closes that one by hand.
