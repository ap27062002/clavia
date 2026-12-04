# Code finder: slice.lb-2124-templates-versions-mark-the-one-on-show

| file | line | what | change |
|---|---|---|---|
| app/src/clavia/templates/page/versions/versionsEntries.tsx | ~115, ~139 | marks a row only when viewing holds its number | marks shownVersion(viewing, newest): the version open, else the newest listed |
| app/src/clavia/templates/page/versions/shownVersion.test.ts | new | tests shownVersion | |

Both lists (the server's and the page's own) use the same rule. The beside-chat picker draws VersionsList too, so it gains the mark.
