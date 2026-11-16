---
finder: code
slice: slice.lb-882-repository-error-state-wording
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `first?.reason` is the ONLY source `data/repository.ts`'s `parseListAnswer` ever gives this screen for a failed read, and it is always the same generic fallback string (`refusalOf(out, 'The Repository could not be read.')`) — the server has no path, today, to hand the screen a genuinely distinct reason. | A fix that kept showing `first?.reason` when it is "meaningful" and fell back to the new copy otherwise would need some way to tell a real reason apart from the generic fallback string, which does not exist — they are both just strings, and in practice they are always the same string. | fe:data/repository.ts "const refused = refusalOf(out, 'The Repository could not be read.')" | answered in code: the fix drops `first?.reason` entirely for this line and shows the new, fixed copy unconditionally — matching the ticket's own words exactly, with nothing left half-specific |
| code.2 | `Retry` (`list.retry`) is wired from `mergeBatches.ts`'s own derived state (`() => failedReads.forEach((r) => r!.refetch())`), not a field on the raw `RepositoryRead` the screen's own mock would set directly; a test asserting Retry still works has to mock `refetch`, not a `retry` field. | A naive test mocking a `retry` field on `useRepositoryList`'s return value would type-check wrong (no such field) or silently assert nothing, since `list.retry` never reads it. | fe:clavia/shared/scrollBatches.ts "retry: () => failedReads.forEach((r) => r!.refetch())" | answered in code: the new test (`RepositoryListScreen.errorState.dom.test.ts`) mocks `refetch` on the `RepositoryRead` and asserts it is called, which is what `list.retry` actually drives |
