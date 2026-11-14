import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { sectionNumbersFor } from '@/review/logic/sectionNumbers';
import { installSearchAnyCase } from '@/word/bridge/searchAnyCase';
import { PARAGRAPHS_CODE } from '@/word/bridge/wordActions';
import type { FakeDocument } from '../fakeWord';
import { READER } from '../sampleContract';
import { freshDocument, paragraphWith } from './helpers';

// The hosted word.js tool bundle, run against the fake Word in node.
//
// The bundle is not in this repo. The test reads it from WORD_JS_PATH when that is set, or else
// downloads the pinned version index.html loads. With neither (offline), the tests are skipped.
const WORD_JS_URL = 'https://assets.unifyapps.com/ms-addIns/tools/1.6.1/word.js';

async function readBundle(): Promise<string | undefined> {
  const path = process.env.WORD_JS_PATH;
  if (path) return readFileSync(path, 'utf8');
  try {
    const response = await fetch(WORD_JS_URL, { signal: AbortSignal.timeout(15000) });
    return response.ok ? await response.text() : undefined;
  } catch {
    return undefined;
  }
}

interface Tool {
  name: string;
  execute: (input: Record<string, unknown>) => Promise<{ type: string; text?: string }[]>;
}

const bundle = await readBundle();
let doc: FakeDocument;
let tools: Tool[];

async function call(name: string, input: Record<string, unknown>) {
  const tool = tools.find((entry) => entry.name === name);
  if (!tool) throw new Error(`no tool ${name}`);
  const blocks = await tool.execute(input);
  const text = blocks.filter((block) => block.type === 'text').map((block) => block.text).join('\n');
  return JSON.parse(text) as { success?: boolean; error?: string; result?: unknown } & Record<string, unknown>;
}

describe.skipIf(!bundle)('the word.js tools on the fake document', () => {
  beforeAll(() => {
    doc = freshDocument();
    const g = globalThis as Record<string, unknown>;
    // the bundle's copilot channel posts window events; node's globalThis is not an EventTarget
    const events = new EventTarget();
    g.addEventListener = events.addEventListener.bind(events);
    g.removeEventListener = events.removeEventListener.bind(events);
    g.dispatchEvent = events.dispatchEvent.bind(events);
    // the bundle checks the browser's history api before it trusts Office
    g.history ??= { pushState() {}, replaceState() {} };
    g.__uaToolLogs = false;
    new Function(bundle!)();
    tools = g.WORD_TOOLS as Tool[];
  });

  it('registers its 16 tools', () => {
    expect(tools).toHaveLength(16);
  });

  it('get_doc_overview reads the fake document', async () => {
    const answer = await call('get_doc_overview', {});
    expect(answer.success).not.toBe(false);
    expect(JSON.stringify(answer)).toContain('Remedies');
  });

  it('search_doc_text finds a phrase', async () => {
    const answer = await call('search_doc_text', { query: 'injunctive relief' });
    expect(answer.success).not.toBe(false);
    expect(JSON.stringify(answer)).toContain('injunctive relief');
  });

  // LB-819: word.js searches with matchCase: true; our wrapper asks again in other cases
  it('search_doc_text misses a heading in another case, and finds it once wrapped', async () => {
    const before = await call('search_doc_text', { query: 'GOVERNING LAW' });
    expect((before.result as { total_matches: number }).total_matches).toBe(0);
    installSearchAnyCase(tools);
    const after = await call('search_doc_text', { query: 'GOVERNING LAW' });
    expect((after.result as { total_matches: number }).total_matches).toBeGreaterThan(0);
    expect(JSON.stringify(after)).toContain('Governing Law');
  });

  it('read_doc_section reads paragraphs', async () => {
    const answer = await call('read_doc_section', { paragraph_start: 0, paragraph_end: 3 });
    expect(answer.success).not.toBe(false);
    expect(JSON.stringify(answer)).toContain('MUTUAL NON-DISCLOSURE AGREEMENT');
  });

  it('get_doc_selection reads the selection', async () => {
    const at = doc.displayText(0, doc.length).indexOf('State of Ohio');
    doc.setSelection({ start: at, end: at + 'State of Ohio'.length });
    const answer = await call('get_doc_selection', {});
    expect(answer.success).not.toBe(false);
    expect(JSON.stringify(answer)).toContain('State of Ohio');
  });

  // word.js changes only the words that differ, so Word shows a word-level redline
  it('edit_doc_text makes a tracked word-level edit', async () => {
    doc.trackingMode = 'TrackAll';
    const answer = await call('edit_doc_text', {
      old_text: 'within five (5) business days',
      new_text: 'within ten (10) business days',
      explanation: 'test',
    });
    expect(answer.success).not.toBe(false);
    expect(paragraphWith(doc, 'promptly return')).toContain('within ten (10) business days');
    const mine = doc.changes().filter((change) => change.revision.author === READER);
    expect(mine.map((change) => doc.displayText(change.start, change.end))).toEqual(['five', 'ten', '5', '10']);
  });

  it('propose_doc_edits checks a proposal against the document', async () => {
    const answer = await call('propose_doc_edits', {
      edits: [
        {
          id: 'law',
          old_text: 'governed by the laws of the State of Ohio',
          new_text: 'governed by the laws of the State of Delaware',
          explanation: 'test',
        },
      ],
    });
    expect(answer.success).not.toBe(false);
    expect(JSON.stringify(answer)).not.toContain('invalid_edits');
  });

  it('execute_office_js runs Office.js against the fake', async () => {
    const answer = await call('execute_office_js', {
      code: 'const p = context.document.body.paragraphs; p.load("items/text"); await context.sync(); return { count: p.items.length };',
    });
    expect(answer).toMatchObject({ success: true, result: { count: 22 } });
  });

  // LB-644: the read the review list takes its section numbers from
  it('the paragraph read gives each clause its section number', async () => {
    const answer = await call('execute_office_js', { code: PARAGRAPHS_CODE });
    const paragraphs = (answer.result as { paragraphs: { text: string; list: string }[] }).paragraphs;
    expect(paragraphs).toHaveLength(22);
    expect(paragraphs.find((p) => p.text === '5. Term')).toEqual({ text: '5. Term', list: '' });
    expect(
      sectionNumbersFor(paragraphs, [
        'This Agreement starts on the date above and continues for',
        'Quillmere shall protect the Confidential Information with at least the same degree of care',
        undefined,
      ]),
    ).toEqual(['5', '3', undefined]);
  });

  it('an Office.js call the fake does not have fails with a clear message', async () => {
    const answer = await call('execute_office_js', {
      code: 'context.document.body.insertTable(2, 2, "End", [["a","b"],["c","d"]]); await context.sync(); return {};',
    }).catch((error: Error) => ({ success: false, error: error.message }));
    expect(String(answer.error)).toContain('FakeWord: Body.insertTable is not supported');
  });
});
