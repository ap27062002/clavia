import { describe, expect, it, vi } from 'vitest';
import { caseVariants, installSearchAnyCase, totalMatches, type SearchableTool } from '../searchAnyCase';

// LB-819: word.js's search_doc_text matches case exactly, so a heading in capitals was "not in the
// contract". The wrapper asks again in other cases when a search finds nothing.

const answer = (total: number, query = '') => [
  { type: 'text', text: JSON.stringify({ success: true, result: { matches: total ? [{ snippet: query }] : [], total_matches: total } }) },
];

/** A stand-in for word.js's tool: finds only the exact text the document holds. */
function searchTool(documentText: string): SearchableTool & { calls: string[] } {
  const calls: string[] = [];
  return {
    name: 'search_doc_text',
    calls,
    execute: vi.fn(async (input: Record<string, unknown>) => {
      const query = String(input.query);
      calls.push(query);
      return answer(documentText.includes(query) ? 1 : 0, query);
    }),
  };
}

describe('search_doc_text finds a phrase in any case (LB-819)', () => {
  it('finds an ALL-CAPS heading from a title-case query', async () => {
    const tool = searchTool('9. MONITORING PLATFORM USAGE AND DATA ANALYTICS');
    installSearchAnyCase([tool]);
    const out = await tool.execute({ query: 'Monitoring Platform Usage', max_results: 5 });
    expect(totalMatches(out)).toBe(1);
    expect(tool.calls).toEqual(['Monitoring Platform Usage', 'MONITORING PLATFORM USAGE']);
  });

  it('finds a sentence-case heading from a capitals query', async () => {
    const tool = searchTool('11. Data privacy');
    installSearchAnyCase([tool]);
    expect(totalMatches(await tool.execute({ query: 'DATA PRIVACY' }))).toBe(1);
  });

  it('asks once when the first search finds it', async () => {
    const tool = searchTool('injunctive relief');
    installSearchAnyCase([tool]);
    await tool.execute({ query: 'injunctive relief' });
    expect(tool.calls).toHaveLength(1);
  });

  it('answers the first search when no case finds it', async () => {
    const tool = searchTool('nothing here');
    installSearchAnyCase([tool]);
    const out = await tool.execute({ query: 'Personal Information' });
    expect(totalMatches(out)).toBe(0);
    expect(tool.calls[0]).toBe('Personal Information');
  });

  it('leaves a refusal or an error alone', async () => {
    const refusal = [{ type: 'text', text: JSON.stringify({ success: false, error: 'query is empty' }) }];
    const tool: SearchableTool = { name: 'search_doc_text', execute: vi.fn(async () => refusal) };
    installSearchAnyCase([tool]);
    expect(await tool.execute({ query: '' })).toBe(refusal);
  });

  it('wraps once, and only search_doc_text', async () => {
    const tool = searchTool('MONITORING');
    const other: SearchableTool = { name: 'read_doc_section', execute: vi.fn(async () => answer(0)) };
    const before = other.execute;
    installSearchAnyCase([tool, other]);
    installSearchAnyCase([tool, other]);
    await tool.execute({ query: 'monitoring' });
    expect(tool.calls).toEqual(['monitoring', 'MONITORING']);
    expect(other.execute).toBe(before);
  });

  it('lists each other case once', () => {
    expect(caseVariants('data privacy')).toEqual(['DATA PRIVACY', 'Data Privacy', 'Data privacy']);
    expect(caseVariants('GENERAL LIMITATION OF LIABILITY')).toEqual([
      'general limitation of liability',
      'General Limitation Of Liability',
      'General limitation of liability',
    ]);
  });
});
