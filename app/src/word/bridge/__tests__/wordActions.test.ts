import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../engine/accept/__tests__/helpers/fakeWindow';
import { WORD_ACTIONS } from '../wordActions';

// The Word tool bundle answers in the model-facing wire shape: text blocks carrying the handler's
// JSON return. A write that did not land must come back `ok: false`, or the pane marks a clause
// applied that the document never changed.
function textBlocks(body: unknown) {
  return [{ type: 'text', text: JSON.stringify(body) }];
}

function installWordTools(execute: (name: string, input: Record<string, unknown>) => unknown) {
  const tools = ['execute_office_js', 'edit_doc_text'].map((name) => ({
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

  it('reports a tool that answered success: false as not landed, with its reason', async () => {
    installWordTools(() => textBlocks({ success: false, error: 'ambiguous match' }));

    const result = await WORD_ACTIONS.replace('old wording', 'new wording');

    expect(result.ok).toBe(false);
    expect(result.error).toBe('ambiguous match');
  });

  it('reports an untracked replace whose wording was not found as not landed', async () => {
    installWordTools(() => textBlocks({ success: true, result: { replaced: false } }));

    const result = await WORD_ACTIONS.replaceUntracked('missing wording', 'new wording');

    expect(result.ok).toBe(false);
  });

  it('places a comment when Word found the passage', async () => {
    installWordTools(() => textBlocks({ success: true, result: { placed: true } }));

    const result = await WORD_ACTIONS.comment('the passage', 'please revise');

    expect(result.ok).toBe(true);
  });

  it('reports a tool that threw as not landed rather than rejecting', async () => {
    installWordTools(() => {
      throw new Error('WordApi 1.4 is not supported');
    });

    await expect(WORD_ACTIONS.comment('the passage', 'please revise')).resolves.toEqual({
      ok: false,
      error: 'WordApi 1.4 is not supported',
      data: null,
    });
  });

  // a slow Word may still make the edit, so silence must not read as a refusal that rolls a card back
  it('answers a write Word never replies to as unanswered, not refused', async () => {
    vi.useFakeTimers();
    installWordTools(() => new Promise(() => undefined));

    const pending = WORD_ACTIONS.replace('old wording', 'new wording');
    await vi.advanceTimersByTimeAsync(15000);

    await expect(pending).resolves.toMatchObject({ ok: false, unanswered: true });
    vi.useRealTimers();
  });

  // Word searches at most 255 characters; replacing a clipped match left the old clause's tail in
  // the contract after the new wording, with tracking off
  it('refuses an untracked replace of wording longer than Word can search, without calling Word', async () => {
    const execute = vi.fn();
    installWordTools(execute);

    const result = await WORD_ACTIONS.replaceUntracked('a'.repeat(300), 'new wording');

    expect(result.ok).toBe(false);
    expect(execute).not.toHaveBeenCalled();
  });

  it('refuses a search Word would read as a special code, without calling Word', async () => {
    const execute = vi.fn();
    installWordTools(execute);

    const result = await WORD_ACTIONS.replaceUntracked('price ^p total', 'new');

    expect(result.ok).toBe(false);
    expect(execute).not.toHaveBeenCalled();
  });
});
