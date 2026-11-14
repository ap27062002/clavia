import { installSearchAnyCase } from './searchAnyCase';
import type { BridgeResult } from './types';

// The add-in's app script loads office.js and the Word tool bundle, which publishes itself as
// `window.WORD_TOOLS`. This only waits for it: loading either a second time breaks Office.

interface WordTool {
  name: string;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

// the app script injects office.js, waits up to 5s for the host handshake, then the bundle
const BUNDLE_WAIT_MS = 25000;
const POLL_MS = 150;
const REPLY_TIMEOUT_MS = 15000;

function getWordTools(): WordTool[] | undefined {
  const tools = (window as { WORD_TOOLS?: unknown }).WORD_TOOLS;
  if (!Array.isArray(tools) || tools.length === 0) return undefined;
  // the pane polls this from its first render, so the agent's searches are wrapped before its first turn (LB-819)
  installSearchAnyCase(tools as WordTool[]);
  return tools as WordTool[];
}

export function isWordReady(): boolean {
  return typeof window !== 'undefined' && Boolean(getWordTools());
}

let settling: Promise<boolean> | undefined;

/** True once the bundle is here; false after the wait, which is every window that is not Word. */
export function waitForWord(): Promise<boolean> {
  settling ??= new Promise<boolean>((resolve) => {
    let waited = 0;
    const poll = () => {
      if (getWordTools()) return resolve(true);
      if (waited >= BUNDLE_WAIT_MS) return resolve(false);
      waited += POLL_MS;
      window.setTimeout(poll, POLL_MS);
    };
    poll();
  }).then((found) => {
    // a slow host can publish the tools after the wait, so a miss is not remembered
    if (!found) settling = undefined;
    return found;
  });
  return settling;
}

function failed(error: string, data: unknown = null): BridgeResult {
  return { ok: false, error, data };
}

/**
 * A tool answers with the model-facing wire shape — content blocks — whose text is the handler's
 * own return, JSON-encoded. Handlers report failure in the body (`success: false`) rather than by
 * throwing, and wrap their data in `result`.
 */
function toBridgeResult(blocks: unknown): BridgeResult {
  const text = (Array.isArray(blocks) ? blocks : [])
    .filter((block): block is { type: 'text'; text: string } => block?.type === 'text')
    .map((block) => block.text)
    .join('\n');

  let data: unknown = null;
  try {
    data = JSON.parse(text);
  } catch {
    // prose rather than a payload
  }
  const body = data && typeof data === 'object' ? (data as Record<string, unknown>) : undefined;
  if (body?.success === false) {
    return failed(typeof body.error === 'string' ? body.error : 'the tool reported failure', data);
  }
  return { ok: true, error: null, data: body && 'result' in body ? body.result : data };
}

export async function callWordTool(
  name: string,
  input: Record<string, unknown>,
): Promise<BridgeResult> {
  if (!(await waitForWord())) return failed('the Word tool bundle is not loaded in this window');
  const tool = getWordTools()?.find((candidate) => candidate.name === name);
  if (!tool) return failed(`this Word bundle has no tool called "${name}"`);

  let timer = 0;
  // Silence is not a refusal: Word on a large document can take longer and still make the edit.
  const unanswered = new Promise<BridgeResult>((resolve) => {
    timer = window.setTimeout(() => {
      resolve({
        ok: false,
        error: 'the document has not answered yet',
        data: null,
        unanswered: true,
      });
    }, REPLY_TIMEOUT_MS);
  });
  try {
    return await Promise.race([tool.execute(input).then(toBridgeResult), unanswered]);
  } catch (error) {
    return failed(error instanceof Error ? error.message : String(error));
  } finally {
    window.clearTimeout(timer);
  }
}

/** `execute_office_js` runs an async function body over `context: Word.RequestContext`. */
export function runOfficeJs(code: string) {
  return callWordTool('execute_office_js', { code, explanation: 'playbook pane' });
}
