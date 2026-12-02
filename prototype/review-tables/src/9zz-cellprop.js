/* the cell views: comment times and source numbers */
/* a comment says when the same way History does: Today, 14:19 */
function cxWhen(w) { var p = String(w || '').split(', '); return p.length > 1 ? activityDay(p[0]) + ', ' + p[1] : String(w || ''); }
/* a source number never starts a line: it stays with the word before it and the punctuation after it */
var cvWhy0 = cvWhy;
cvWhy = function () { var t = cvWhy0.apply(this, arguments); return t ? t.replace(/([^\s<>]*)(<button class="cv-m"[^>]*>\d+<\/button>)([.,;:)]?)/g, '<span class="cv-nw">$1$2$3</span>') : t; };
