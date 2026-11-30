# Cases: slice.lb-1182-skill-author-refusal-for-a-hidden-skill

| case | answer |
|---|---|
| happy path: the author changes or deletes their skill | unchanged: "Skill saved." / "Skill deleted." (hk2, 1 Dec) |
| not allowed: a legal admin or a requester changes or deletes a lawyer's skill | "Only the person who added a skill can change or delete it. Nothing was saved." / "... Nothing was deleted."; the row is unchanged (qa_api, 1 Dec) |
| not allowed, admin caller who can read the row | unchanged: the row is read and the owner check answers the same words (test lane) |
| not found: a made-up id, or a skill deleted since | "That skill is gone. It may have been deleted. ..." (by-id read answers {}) |
| empty input: no skillId on change or delete | unchanged: "That skill is gone..." |
| an enterprise-chat skill of someone else, not Clavia's | the author refusal instead of "cannot be changed here"; both refuse and write nothing (finding F-2026-12-01-118202) |
| two people at the same time, same name | not caught: each read sees only its own skills (finding F-2026-12-01-118201) |
| one person, two adds of one name at once | one stays; the later add (later createdTime; the id breaks a tie) deletes its own row and answers "already exists" (qa_api: 3 runs on v9, 3 on v10) |
| three or more adds at once | only the first by createdTime (then id) stays; every other run deletes its own row |
| a step fails half way: the re-read fails | the skill is kept and deployed (onError CONTINUE); nothing is lost |
| linked thing gone | n/a: a skill links to nothing |
| people part way | n/a: no part-way state |
| history and privacy | no history row; the by-id read returns nothing of another person's row; node and variable logging stay off |
