# Evidence: the Word view, loop round 3, right to left, columns, page borders, line numbers and objects

Drawn by `renderDocxToHtml` in Chromium (the loop 3 harness), before (origin/main 7d1cf1e2) and after (this
branch). Each image is before on the left, after on the right. The crafted files say on each line what Word draws.

| file | what to see |
|---|---|
| n02-bidi-p1.jpg | Hebrew set jc=left and jc=start now sit at the right edge, jc=right at the left edge; the w:bidiVisual table has COL1 at the right, COL3 at the left |
| n06-pgborders-p1.jpg | a double 3pt box 24pt from the page edge, on every page |
| n07-lnnum-p1.jpg, n07-lnnum-p3.jpg | 1, 2, 3 … in the left margin, 18pt from the text, again from 1 on each page; the SUPPRESSED paragraph has none and the count goes on after it |
| n08-cols-p1.jpg | "COLA-2 must start at the TOP of column 2" now does (column break); the unequal columns (COLC) are still equal (findings) |
| n11-objects-p1.jpg | the embedded sheet's picture (144 by 72pt) between OLE-BEFORE and OLE-AFTER; the display equation centred. The chart and SmartArt are still blank, and the view now shows "This preview may not match the file exactly" for them |
| c2-shapes-p1.jpg | a public-style crafted file with a page border and line numbers: drawn now; a drop cap and text boxes get no number |

After the #769 review (the reviewer's crafted files, rv769):

| file | what to see |
|---|---|
| rv769-r02b-bilingual-p1.jpg | a two-column bilingual contract with a column break after each language. main (left) runs the clauses on, ignoring the breaks; the first push of #769 drew a third, fourth… column past the right edge (4777px, clipped, words gone); now (right) each clause pair is one page, English left, Arabic right, as Word |
| rv769-r03-borders-p1.jpg | a border measured from the text: the first push struck through the footer; now the box goes round the header and the footer |
