
/* ---------- Filter from a column's menu: the filter builder, opened under the column with a rule for it ready ---------- */
ACTS({ colFilterHere: function (el) { var k = el.dataset.arg, th = $('th[data-c="' + k + '"]'); S.menu = null; openFilterBuilder(th || $('.tbar [data-act=filterMenu]'), k); } });

