---
finder: code
slice: slice.canvas-width-default
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the comments-open layout takes 0.75 of the same value | with a chat's Comments pane open the canvas widens too (about 52% instead of 40%) and the conversation narrows | fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px minmax(0, calc(var(--artifact-w) * 0.75)) var(--comments-w);" |
| code.2 | the 70% default would squeeze the conversation below the drag floor on a narrow main area | 70% of a narrow main area leaves the conversation too small unless the default keeps the drag's 360-pixel floor | fe:clavia/artifact/ArtifactPanel.tsx "const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))" |
