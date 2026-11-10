---
id: bugs.chat-thread-word-pane-history-refetch
slice: slice.chat-thread-word-pane-history-refetch
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.chat-thread-word-pane-history-refetch

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.word-pane-history-misses-the-chat-just-had | S1 | a chat just had in the Word add-in's Ask pane was missing from its Chat History drawer until the pane was opened again (QA TC23, LB-415) | fe:word/ask/AskScreen.tsx "const [historyOpen, setHistoryOpen] = useState(false)" | book | write-prd front-pages-writer: the screens rows list screens from the prototype and app/src/clavia, and the Word add-in's Ask pane (app/src/word) was built from prd-work/word-addin/scope.md with no book page, so no rule said when its history list is read | chg.2026-11-10.chat-thread-word-pane-history-refetch | todo.144086 |
