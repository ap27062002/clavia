// LB-819: the hosted word.js's `search_doc_text` matches case exactly (`matchCase: true`), so the
// agent's "Monitoring Platform" misses the heading "MONITORING PLATFORM USAGE AND DATA ANALYTICS"
// and it tells the reader the section is not in the contract. word.js is not ours to change (it
// is built by the add-in team and loaded by index.html), so until it searches any case, this wraps
// its tool: when a search finds nothing, it asks again in capitals, small letters, Title Case and
// Sentence case, and answers with the first that finds something, in word.js's own shape.
//
// word.js looks a tool up by name on every call and runs its `execute`, on the same objects it
// puts on `window.WORD_TOOLS`, so changing `execute` there is what the copilot runs.

export interface SearchableTool {
  name: string;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

const SEARCH_TOOL = 'search_doc_text';
const WRAPPED = Symbol.for('legal-brain.searchAnyCase');

const titleCase = (text: string) => text.toLowerCase().replace(/(^|[\s(/-])(\p{L})/gu, (_m, gap: string, ch: string) => gap + ch.toUpperCase());
const sentenceCase = (text: string) => {
  const lower = text.toLowerCase();
  return lower.replace(/\p{L}/u, (ch) => ch.toUpperCase());
};

/** The other ways a phrase may be written in the document, the phrase itself left out. */
export function caseVariants(query: string): string[] {
  const seen = new Set([query]);
  const out: string[] = [];
  for (const variant of [query.toUpperCase(), query.toLowerCase(), titleCase(query), sentenceCase(query)]) {
    if (seen.has(variant)) continue;
    seen.add(variant);
    out.push(variant);
  }
  return out;
}

/** `total_matches` of a search answer (word.js's content blocks), or undefined when it is not one. */
export function totalMatches(blocks: unknown): number | undefined {
  const text = (Array.isArray(blocks) ? blocks : [])
    .filter((block): block is { type: 'text'; text: string } => block?.type === 'text' && typeof block.text === 'string')
    .map((block) => block.text)
    .join('\n');
  try {
    const answer = JSON.parse(text) as { success?: unknown; result?: { total_matches?: unknown } };
    const total = answer?.success === true ? answer.result?.total_matches : undefined;
    return typeof total === 'number' ? total : undefined;
  } catch {
    return undefined;
  }
}

/** Wraps word.js's `search_doc_text` once. Does nothing when the tool is missing or already wrapped. */
export function installSearchAnyCase(tools: SearchableTool[]): void {
  const tool = tools.find((entry) => entry?.name === SEARCH_TOOL) as (SearchableTool & { [WRAPPED]?: true }) | undefined;
  if (!tool || tool[WRAPPED] || typeof tool.execute !== 'function') return;
  const original = tool.execute.bind(tool);
  tool.execute = async (input) => {
    const first = await original(input);
    // only a search that ran and found nothing is asked again; a refusal or an error stands
    if (totalMatches(first) !== 0) return first;
    const query = typeof input?.query === 'string' ? input.query.trim() : '';
    for (const variant of caseVariants(query)) {
      const next = await original({ ...input, query: variant });
      if ((totalMatches(next) ?? 0) > 0) return next;
    }
    return first;
  };
  tool[WRAPPED] = true;
}
