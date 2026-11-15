---
finder: code
slice: slice.repository-list-keep-rows-while-loading
status: done
---

# Hard parts found by reading: code

One: a held view must never stand in for an answer of another kind. The held groups are kept
only under the same grouping (a new grouping shows its own loading state), never when the last
answer had no groups (its "nothing matches" would stand in for the next read's), and never over
a failure or a refusal. All N takes the newest answer by the server's read time, so a cached
older answer shown for a moment cannot put back an older number.
