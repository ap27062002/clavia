import { cleanSpaces } from './normalize';

export type DiffSide = 'original' | 'updated';

// The analysis paints its redline red (struck: words the proposal removes, still in the document)
// and blue (underlined: words it adds). Any notation of those colours, the tag or the decoration.
function isRedStyle(style: string): boolean {
  return /b91c1c|rgb\(\s*185\s*,\s*28\s*,\s*28\s*\)|line-through/i.test(style);
}

function isBlueStyle(style: string): boolean {
  return (
    /2563eb|rgb\(\s*37\s*,\s*99\s*,\s*235\s*\)/i.test(style) ||
    (/underline/i.test(style) && !isRedStyle(style))
  );
}

/**
 * One side of the redline as plain text: 'original' drops the additions (the clause as the
 * document reads today, which is the only verbatim copy of it), 'updated' drops the removals.
 * Line breaks (<br>, <p>, <div>, <li>) become '\n' so list items stay apart.
 */
export function diffSide(diffHtml: string, keep: DiffSide): string {
  if (!diffHtml) return '';
  try {
    return sideFromDom(diffHtml, keep);
  } catch {
    return sideFromMarkup(diffHtml, keep);
  }
}

/** Both sides, whitespace cleaned; `hasChange` is false for a redline with no marked spans. */
export function splitDiff(diffHtml: string, squashText: (text: string) => string) {
  const original = cleanSpaces(diffSide(diffHtml, 'original')).trim();
  const updated = cleanSpaces(diffSide(diffHtml, 'updated')).trim();
  return {
    original,
    updated,
    hasChange: Boolean(diffHtml) && squashText(original) !== squashText(updated),
  };
}

function sideFromDom(diffHtml: string, keep: DiffSide): string {
  const doc = new DOMParser().parseFromString(diffHtml, 'text/html');
  doc.querySelectorAll('br').forEach((element) => {
    element.replaceWith(doc.createTextNode('\n'));
  });
  doc.querySelectorAll('p,div,li,tr,h1,h2,h3,h4,h5,h6').forEach((element) => {
    element.appendChild(doc.createTextNode('\n'));
  });
  doc.querySelectorAll('span,font,del,ins,s,strike,u').forEach((element) => {
    if (!element.isConnected) return;
    if (shouldDrop(element, keep)) element.remove();
  });
  return doc.body.textContent ?? '';
}

function shouldDrop(element: Element, keep: DiffSide): boolean {
  const tag = element.tagName.toLowerCase();
  const style = `${element.getAttribute('style') ?? ''} color:${element.getAttribute('color') ?? ''}`;
  const isRed = tag === 'del' || tag === 's' || tag === 'strike' || isRedStyle(style);
  const isBlue = !isRed && (tag === 'ins' || isBlueStyle(style));
  return (keep === 'original' && isBlue) || (keep === 'updated' && isRed);
}

// the same split on raw markup, for a host without DOMParser
function sideFromMarkup(diffHtml: string, keep: DiffSide): string {
  const dropPattern =
    keep === 'original'
      ? /<(ins)\b[^>]*>[\s\S]*?<\/ins>|<span[^>]*(2563eb|rgb\(\s*37\s*,\s*99\s*,\s*235\s*\))[^>]*>[\s\S]*?<\/span>/gi
      : /<(del|s|strike)\b[^>]*>[\s\S]*?<\/\1>|<span[^>]*(b91c1c|rgb\(\s*185\s*,\s*28\s*,\s*28\s*\)|line-through)[^>]*>[\s\S]*?<\/span>/gi;
  return diffHtml
    .replace(dropPattern, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h\d)>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&');
}
