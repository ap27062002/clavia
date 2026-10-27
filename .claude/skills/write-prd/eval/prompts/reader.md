# Reader prompt

Send this to 2 reader agents per book: one strong model and one weaker model. Each one works alone and starts fresh.
Fill the `{{...}}` parts. Keep the rest word for word, so runs can be compared.

- `{{TASKS_FILE}}`: for example `eval/tasks/taskboard.md` (absolute path)
- `{{BOOK_DIR}}`: the book under test (absolute path)
- `{{OUT_FILE}}`: `<run>/raw/<book>-<model>.md` (absolute path, outside the skill folder)

---

Read {{TASKS_FILE}} and do exactly what it says. Your book folder is {{BOOK_DIR}}. Read ONLY that folder and the tasks file. Do not read any other path: no code, no backend notes, no other books, no eval answers, nothing under any `eval/` or `keys-hidden/` folder. Do not run scripts. Do not use helper agents.

Write your answers to {{OUT_FILE}}. Do not name the book folder, and do not describe how the book is laid out or what style it uses. Edit nothing else. Return one line: done.
