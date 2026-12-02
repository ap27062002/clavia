---
id: tasks.chat-composer-repository-filter-window
kind: tasks
slice: slice.chat-composer-repository-filter-window
change: chg.2026-12-01.chat-composer-repository-filter-window
status: done
---

# Tasks: slice.chat-composer-repository-filter-window

| task | side | entity | rows | done |
|---|---|---|---|---|
| t.01 Groups automation takes `filters`, answers `facets`, owner, format, modifiedAt | backend | automation Legal Repository \| Groups 6b0d2bb1… (v2 deployed on QA) | r.the-repository-picker-narrows-by-filters-in-one-flat-list | yes |
| t.02 data/repositoryPicker.ts: list ask, filters, facets, keepPreviousData | frontend | page | same | yes |
| t.03 RepositoryPicker.tsx + repositoryPickerModel.ts + css: the prototype window | frontend | page | same, r.every-menu-opens-downward-and-every-list-takes-the-keyboard | yes |
| t.04 Composer.tsx: DICTATION on; rich box skips the draft overlay | frontend | page | chat-thread.dictate-an-ask rules | yes |
| t.05 ModelPicker always opens downward; Prompts and Send lose their tooltips (prototype) | frontend | page | r.every-menu-opens-downward-and-every-list-takes-the-keyboard | yes |
| t.06 tests: RepositoryPicker.dom.test.ts, repositoryPickerModel.test.ts, data/repositoryPicker.test.ts | test | vitest | all above | yes |
