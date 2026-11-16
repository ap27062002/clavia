export interface Needle {
  key: string;
  /** the clause's own wording; a title alone is too short to score */
  source: string;
  /**
   * The share of the clause's words a paragraph must hold to count as found. Unset, about a third
   * will do. A clause chip asks for more (B5.5): with its clause deleted, a paragraph sharing a
   * third of its words, about something else, was selected in its place.
   */
  minShare?: number;
}

/**
 * An `execute_office_js` body that finds each clause in the document and, with `selectKey`,
 * selects that one.
 *
 * Not `body.search()`: on counterparty paper it sees text that is a PENDING DELETION, cannot cross
 * a paragraph mark and folds no quotes, so it misses or jumps to the wrong place. This reads every
 * paragraph's clean text once, scores each against the clause's words by longest common
 * subsequence, then grows the best paragraph over the neighbours that are still the clause.
 */
export function getLocatorBody(needles: Needle[], selectKey: string | null): string {
  return (
    'var NEEDLES = ' +
    JSON.stringify(needles) +
    ';\n' +
    'var SELECT = ' +
    JSON.stringify(selectKey) +
    ';\n' +
    'var fold = function (s) { return String(s || "")\n' +
    '  .replace(/[\\u00ad\\u200b-\\u200f\\u2060\\ufeff]/g, "")\n' +
    '  .replace(/[\\u2018\\u2019\\u201a\\u201b\\u2032\\u02bc]/g, "\'")\n' +
    '  .replace(/[\\u201c\\u201d\\u201e\\u2033]/g, String.fromCharCode(34))\n' +
    '  .replace(/[\\u2010-\\u2015\\u2212]/g, "-")\n' +
    '  .replace(/[\\u00a0\\u2000-\\u200a\\u202f\\u205f\\t]/g, " ")\n' +
    '  .toLowerCase(); };\n' +
    "var words = function (s) { return fold(s).match(/[a-z0-9\\u00c0-\\uffff]+(?:'[a-z]+)?/g) || []; };\n" +
    'var paras = context.document.body.paragraphs;\n' +
    'paras.load("items/text");\n' +
    'await context.sync();\n' +
    'var items = paras.items;\n' +
    // clean text where the client supports it: a pending deletion must not match
    'var clean = null;\n' +
    'try {\n' +
    '  clean = items.map(function (paragraph) { return paragraph.getReviewedText("Current"); });\n' +
    '  await context.sync();\n' +
    '} catch (e) { clean = null; }\n' +
    'var P = items.map(function (paragraph, index) {\n' +
    '  var t = clean ? String(clean[index].value || "") : String(paragraph.text || "");\n' +
    '  return { i: index, w: words(t), wd: words(paragraph.text) };\n' +
    '});\n' +
    'var docSet = {};\n' +
    'P.forEach(function (entry) { entry.w.concat(entry.wd).forEach(function (word) { docSet[word] = true; }); });\n' +
    'var docSeq = " " + P.map(function (entry) { return entry.w.join(" "); }).join(" ") + " ";\n' +
    // the analysis can glue a heading onto its body ("ASSIGNMENTThis") — split it when both
    // halves really sit next to each other in the document
    'var split = function (list) {\n' +
    '  var out = [];\n' +
    '  list.forEach(function (word) {\n' +
    '    if (docSet[word] || word.length < 4) { out.push(word); return; }\n' +
    '    for (var cut = 2; cut <= word.length - 2; cut++) {\n' +
    '      var head = word.slice(0, cut), tail = word.slice(cut);\n' +
    '      if (docSet[head] && docSet[tail] && docSeq.indexOf(" " + head + " " + tail + " ") !== -1) { out.push(head, tail); return; }\n' +
    '    }\n' +
    '    out.push(word);\n' +
    '  });\n' +
    '  return out;\n' +
    '};\n' +
    'var lcs = function (a, b) {\n' +
    '  if (!a.length || !b.length) return 0;\n' +
    '  var prev = new Array(b.length + 1); for (var cell = 0; cell <= b.length; cell++) prev[cell] = 0;\n' +
    '  for (var aAt = 1; aAt <= a.length; aAt++) {\n' +
    '    var row = new Array(b.length + 1); row[0] = 0;\n' +
    '    for (var bAt = 1; bAt <= b.length; bAt++) row[bAt] = a[aAt-1] === b[bAt-1] ? prev[bAt-1] + 1 : Math.max(prev[bAt], row[bAt-1]);\n' +
    '    prev = row;\n' +
    '  }\n' +
    '  return prev[b.length];\n' +
    '};\n' +
    'var results = [];\n' +
    'var chosen = null;\n' +
    'NEEDLES.forEach(function (needle) {\n' +
    '  var C = split(words(needle.source));\n' +
    '  if (C.length < 3) { results.push({ key: needle.key, status: "too-short" }); return; }\n' +
    '  var cset = {}; C.forEach(function (word) { cset[word] = true; });\n' +
    '  var share = function (entry) {\n' +
    '    var pick = function (list) { if (!list.length) return 0; var count = 0; list.forEach(function (word) { if (cset[word]) count++; }); return count / list.length; };\n' +
    '    return Math.max(pick(entry.w), pick(entry.wd));\n' +
    '  };\n' +
    '  var best = null;\n' +
    '  P.forEach(function (entry) {\n' +
    '    if (!entry.w.length && !entry.wd.length) return;\n' +
    '    var quick = 0; entry.w.forEach(function (word) { if (cset[word]) quick++; });\n' +
    '    if (quick < Math.min(3, C.length)) return;\n' +
    '    var hit = Math.max(lcs(C, entry.w), lcs(C, entry.wd));\n' +
    '    var fit = hit / Math.max(1, entry.w.length || entry.wd.length);\n' +
    '    if (!best || hit > best.hit || (hit === best.hit && fit > best.fit)) best = { i: entry.i, hit: hit, fit: fit };\n' +
    '  });\n' +
    '  var needed = Math.max(Math.min(5, Math.ceil(C.length * 0.3)), needle.minShare ? Math.ceil(C.length * needle.minShare) : 0);\n' +
    '  if (!best || best.hit < needed) { results.push({ key: needle.key, status: "not-found" }); return; }\n' +
    '  var first = best.i, last = best.i, covered = best.hit;\n' +
    '  var grow = function (dir) {\n' +
    '    var cursor = (dir < 0 ? first : last) + dir, skipped = 0;\n' +
    '    while (cursor >= 0 && cursor < P.length && skipped <= 2 && Math.abs(cursor - best.i) <= 12 && covered < C.length * 0.98) {\n' +
    '      var entry = P[cursor];\n' +
    '      if (!entry.w.length && !entry.wd.length) { skipped++; cursor += dir; continue; }\n' +
    '      if (share(entry) < 0.6) break;\n' +
    '      if (dir < 0) first = cursor; else last = cursor;\n' +
    '      entry.w.forEach(function (word) { if (cset[word]) covered++; });\n' +
    '      skipped = 0; cursor += dir;\n' +
    '    }\n' +
    '  };\n' +
    '  grow(-1); grow(1);\n' +
    '  results.push({ key: needle.key, status: "located", first: first, last: last, matched: best.hit, of: C.length });\n' +
    '  if (SELECT !== null && needle.key === SELECT) chosen = { first: first, last: last };\n' +
    '});\n' +
    'if (chosen) {\n' +
    '  items[chosen.first].getRange("Start").expandTo(items[chosen.last].getRange("End")).select();\n' +
    '  await context.sync();\n' +
    '}\n' +
    'return results;'
  );
}
