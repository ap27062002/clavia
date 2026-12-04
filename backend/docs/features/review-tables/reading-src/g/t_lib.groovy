//#include lib
def out = [:]
out.d1 = parseAnswer('date', '30 Jun 2027', [])
out.d2 = parseAnswer('date', '3 Feb 2029', [])
out.d3 = parseAnswer('date', '31 Feb 2029', [])
out.n1 = parseAnswer('number', '3 years', [])
out.n2 = parseAnswer('number', '90 days', [])
out.n3 = parseAnswer('number', '1,200', [])
out.c1 = parseAnswer('currency', 'USD 627,000', [])
out.c2 = parseAnswer('currency', '£3m', [])
out.c3 = parseAnswer('currency', '12 months of fees', [])
out.c4 = parseAnswer('currency', '627,000 EUR', [])
out.y = parseAnswer('yes-no', 'Yes', [])
List opts = [[key:'o1',label:'England'],[key:'o2',label:'Ireland']]
out.p1 = parseAnswer('pick-one', 'ireland', opts)
out.p2 = parseAnswer('pick-many', 'England, Ireland', opts)
out.l = letterOf([reviewState:'not-yet-verified', needsReview:false, emptyKind:'not-found', value:''])
return out
