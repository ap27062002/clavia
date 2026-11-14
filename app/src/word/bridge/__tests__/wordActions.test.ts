import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../engine/accept/__tests__/helpers/fakeWindow';
import { WORD_ACTIONS } from '../wordActions';

// The Word tool bundle answers in the model-facing wire shape: text blocks carrying the handler's
// JSON return. A call that did not succeed must come back `ok: false`, never as a result.
function textBlocks(body: unknown) {
  return [{ type: 'text', text: JSON.stringify(body) }];
}

function installWordTools(execute: (name: string, input: Record<string, unknown>) => unknown) {
  const tools = ['execute_office_js'].map((name) => ({
    name,
    execute: (input: Record<string, unknown>) => Promise.resolve(execute(name, input)),
  }));
  Object.assign(window, { WORD_TOOLS: tools });
}

afterEach(() => {
  Reflect.deleteProperty(window, 'WORD_TOOLS');
});

describe('Word actions', () => {
  it('reads the document text out of the result envelope', async () => {
    installWordTools(() =>
      textBlocks({ success: true, result: { text: 'Term. Fees.', length: 11 } }),
    );

    await expect(WORD_ACTIONS.documentText()).resolves.toEqual({
      ok: true,
      error: null,
      data: { text: 'Term. Fees.', length: 11 },
    });
  });

  it('reports a tool that answered success: false as not ok, with its reason', async () => {
    installWordTools(() => textBlocks({ success: false, error: 'ambiguous match' }));

    const result = await WORD_ACTIONS.documentText();

    expect(result.ok).toBe(false);
    expect(result.error).toBe('ambiguous match');
  });

  it('reports a tool that threw as not ok rather than rejecting', async () => {
    installWordTools(() => {
      throw new Error('WordApi 1.4 is not supported');
    });

    await expect(WORD_ACTIONS.documentText()).resolves.toEqual({
      ok: false,
      error: 'WordApi 1.4 is not supported',
      data: null,
    });
  });

  // a slow Word may still answer, so silence must not read as a refusal
  it('answers a call Word never replies to as unanswered, not refused', async () => {
    vi.useFakeTimers();
    installWordTools(() => new Promise(() => undefined));

    const pending = WORD_ACTIONS.documentText();
    await vi.advanceTimersByTimeAsync(15000);

    await expect(pending).resolves.toMatchObject({ ok: false, unanswered: true });
    vi.useRealTimers();
  });
});
