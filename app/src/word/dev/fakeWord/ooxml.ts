// A small OOXML writer and reader for the fake document, enough for the Word engine to save a
// clause and put it back (getOoxml, then insertOoxml). It writes paragraphs, their style, and
// tracked insertions and deletions with their authors. It reads that back, and from any other
// OOXML it takes the plain text only: no fonts, tables, pictures, fields or comments.

import type { Char, FakeDocument, Revision, Span } from './document';

const W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const unescapeXml = (text: string) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_all, code: string) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, '&');

const styleId = (style: string) => style.replace(/\s+/g, '');

function revisionTag(kind: 'ins' | 'del', revision: Revision, inner: string): string {
  const date = revision.date.toISOString().replace(/\.\d+Z$/, 'Z');
  return `<w:${kind} w:id="${revision.id}" w:author="${escapeXml(revision.author)}" w:date="${date}">${inner}</w:${kind}>`;
}

function runXml(text: string, deleted: boolean): string {
  const tag = deleted ? 'w:delText' : 'w:t';
  return `<w:r><${tag} xml:space="preserve">${escapeXml(text)}</${tag}></w:r>`;
}

/** The span as an OOXML package: one <w:p> per paragraph it touches, cut to the span. */
export function writeOoxml(doc: FakeDocument, span: Span): string {
  const paragraphs = doc.marksIn(span).map((mark) => {
    const where = doc.paragraphAt(mark);
    const from = Math.max(where.start, span.start);
    const to = Math.min(where.mark, span.end);
    let runs = '';
    let at = from;
    while (at < to) {
      const first = doc.chars[at];
      let end = at + 1;
      while (end < to && doc.chars[end].ins === first.ins && doc.chars[end].del === first.del) end++;
      let xml = runXml(doc.displayText(at, end), Boolean(first.del));
      if (first.del) xml = revisionTag('del', first.del, xml);
      if (first.ins) xml = revisionTag('ins', first.ins, xml);
      runs += xml;
      at = end;
    }
    const markInSpan = where.mark >= span.start && where.mark < span.end;
    let markRevisions = '';
    if (markInSpan && mark.ins) markRevisions += revisionTag('ins', mark.ins, '').replace(/><\/w:ins>$/, '/>');
    if (markInSpan && mark.del) markRevisions += revisionTag('del', mark.del, '').replace(/><\/w:del>$/, '/>');
    const markProps = markRevisions ? `<w:rPr>${markRevisions}</w:rPr>` : '';
    const style = mark.style ?? 'Normal';
    return `<w:p><w:pPr><w:pStyle w:val="${escapeXml(styleId(style))}" w:name="${escapeXml(style)}"/>${markProps}</w:pPr>${runs}</w:p>`;
  });
  return (
    '<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">' +
    '<pkg:part pkg:name="/word/document.xml" pkg:contentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml">' +
    `<pkg:xmlData><w:document xmlns:w="${W_NS}"><w:body>${paragraphs.join('')}<w:sectPr/></w:body></w:document></pkg:xmlData>` +
    '</pkg:part></pkg:package>'
  );
}

function attribute(tag: string, name: string): string | undefined {
  const found = new RegExp(`\\b${name}="([^"]*)"`).exec(tag);
  return found ? unescapeXml(found[1]) : undefined;
}

/**
 * The characters an OOXML string holds: each paragraph's text, a '\r' between paragraphs, and the
 * tracked changes it carries. The last paragraph's own '\r' is left out: the text goes INTO the
 * paragraph it is inserted in, as Word does.
 */
export function readOoxml(doc: FakeDocument, ooxml: string): Char[] {
  const revisions = new Map<string, Revision>();
  const revisionOf = (tag: string) => {
    const key = `${attribute(tag, 'w:id') ?? ''}|${attribute(tag, 'w:author') ?? ''}`;
    let revision = revisions.get(key);
    if (!revision) {
      const date = attribute(tag, 'w:date');
      revision = doc.newRevision(attribute(tag, 'w:author') ?? 'Unknown', date ? new Date(date) : new Date());
      revisions.set(key, revision);
    }
    return revision;
  };
  const paragraphs = [...ooxml.matchAll(/<w:p\b[^>]*?(?:\/>|>([\s\S]*?)<\/w:p>)/g)].map((match) => match[1] ?? '');
  const chars: Char[] = [];
  paragraphs.forEach((paragraph, index) => {
    const props = /<w:pPr>([\s\S]*?)<\/w:pPr>/.exec(paragraph)?.[1] ?? '';
    const body = paragraph.replace(/<w:pPr>[\s\S]*?<\/w:pPr>/, '');
    let ins: Revision | undefined;
    let del: Revision | undefined;
    for (const token of body.matchAll(/<w:(ins|del)\b[^>]*>|<\/w:(ins|del)>|<w:(t|delText)\b[^>]*>([\s\S]*?)<\/w:(?:t|delText)>|<w:tab\/>/g)) {
      const [whole, open, close, , text] = token;
      if (open === 'ins') ins = revisionOf(whole);
      else if (open === 'del') del = revisionOf(whole);
      else if (close === 'ins') ins = undefined;
      else if (close === 'del') del = undefined;
      else if (whole === '<w:tab/>') chars.push({ ch: '\t', ins, del });
      else for (const ch of unescapeXml(text ?? '')) chars.push({ ch, ins, del });
    }
    if (index === paragraphs.length - 1) return;
    const style = attribute(/<w:pStyle\b[^>]*>/.exec(props)?.[0] ?? '', 'w:name');
    const markIns = /<w:ins\b[^>]*\/>/.exec(props)?.[0];
    const markDel = /<w:del\b[^>]*\/>/.exec(props)?.[0];
    chars.push({
      ch: '\r',
      style: style ?? 'Normal',
      ins: markIns ? revisionOf(markIns) : undefined,
      del: markDel ? revisionOf(markDel) : undefined,
    });
  });
  return chars;
}
