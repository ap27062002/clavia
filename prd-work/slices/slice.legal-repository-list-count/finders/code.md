---
finder: code
slice: slice.legal-repository-list-count
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | N on All N is drawn exactly as the List answer states it; whether N leaves out In process rows and counts only documents the person can see is done only by Legal Repository List on orbit, whose export is not in backend/ on this branch | the browser cannot get N wrong and cannot get it right: a server count that includes a person's In process uploads shows unnoticed unless a proof has an In process row on screen | fe:data/repository.ts "all: num(out.all)," · fe:clavia/repository/RepositoryListScreen.tsx "{answer?.all ?? 0}" · legal-repository-document.r.all-n-clears-filters-only |
