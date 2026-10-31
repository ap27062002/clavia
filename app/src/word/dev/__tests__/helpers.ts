// Shared set-up for the fake Word tests: a fresh sample contract on the global window, and small
// readers that go through Word.run like the real callers do.

import '../../engine/accept/__tests__/helpers/fakeWindow';
import { FakeDocument, installFakeWord } from '../fakeWord';
import { sampleContract } from '../sampleContract';

export function freshDocument(): FakeDocument {
  const doc = new FakeDocument(sampleContract());
  installFakeWord(globalThis, doc);
  window.localStorage.clear();
  return doc;
}

/** Every paragraph's text with all pending changes taken. */
export function currentParagraphs(doc: FakeDocument): string[] {
  return doc.currentText(0, doc.length - 1).split('\r');
}

export function paragraphWith(doc: FakeDocument, words: string): string {
  const found = currentParagraphs(doc).find((text) => text.includes(words));
  if (found === undefined) throw new Error(`no paragraph has "${words}"`);
  return found;
}

/**
 * A stand-in for word.js's execute_office_js: runs the code over the fake Word.run and answers in
 * the same wire shape (text blocks carrying `{ success, result }`). Enough for the bridge's own
 * scripts (document text, go to clause, untracked replace, comment).
 */
export function installExecuteOfficeJs() {
  const tool = {
    name: 'execute_office_js',
    async execute(input: { code: string }) {
      try {
        const run = new Function('context', 'Word', `return (async () => {\n${input.code}\n})();`);
        const word = (globalThis as unknown as { Word: { run: (batch: unknown) => Promise<unknown> } }).Word;
        const result = await word.run((context: unknown) => run(context, word));
        return [{ type: 'text', text: JSON.stringify({ success: true, result }) }];
      } catch (error) {
        return [{ type: 'text', text: JSON.stringify({ success: false, error: String((error as Error).message) }) }];
      }
    },
  };
  Object.assign(window, { WORD_TOOLS: [tool] });
}
