# Code finder: slice.lb-2123-templates-search-box-open-on-return

| file | line | what | change |
|---|---|---|---|
| app/src/clavia/templates/list/TemplatesListScreen.tsx | ~203 | the box's open class and tab stop read searchOpen only | read searchBoxOpen(searchOpen, typed) instead |
| app/src/clavia/templates/list/listUi.ts | ~115 | (new) searchBoxOpen | open while opened or holding words; tested in searchBoxOpen.test.ts |

Siblings checked: ReviewTablesListScreen.tsx already keeps its box open while it holds words; PlaybookView.tsx's clause search too (findOpen or q).
