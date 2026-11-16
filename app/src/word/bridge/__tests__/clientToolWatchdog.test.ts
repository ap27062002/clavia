// @vitest-environment happy-dom
// window.dispatchEvent/addEventListener need a real EventTarget, which node's global object does
// not have; happy-dom gives this test file one, as it does for the app's other DOM-event tests.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { RETRY_AFTER_MS, resetClientToolWatchdog, startClientToolWatchdog, TIMEOUT_MS } from '../clientToolWatchdog';

interface Invoke {
  toolCallId: string;
  name: string;
  input?: unknown;
}

function invoke(data: Invoke, copilotId = 'c1') {
  window.dispatchEvent(
    new CustomEvent('clientTools:invoke', {
      detail: { source: 'unifyapps', type: 'clientTools:invoke', copilotId, data },
    }),
  );
}

function result(toolCallId: string, copilotId = 'c1') {
  window.dispatchEvent(
    new CustomEvent('clientTools:result', {
      detail: { source: 'unifyapps', type: 'clientTools:result', copilotId, data: { toolCallId, content: [], isError: false } },
    }),
  );
}

function listenFor(eventType: string) {
  const seen: CustomEvent[] = [];
  const handler = (e: Event) => seen.push(e as CustomEvent);
  window.addEventListener(eventType, handler);
  return { seen, stop: () => window.removeEventListener(eventType, handler) };
}

describe('startClientToolWatchdog', () => {
  let stop: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    stop = startClientToolWatchdog();
  });

  afterEach(() => {
    stop();
    resetClientToolWatchdog();
    vi.useRealTimers();
  });

  // LB-820: a tool that never answers must not leave the turn spinning forever - the watchdog
  // answers it itself, as a failure, once TIMEOUT_MS has passed with no real result.
  it('answers a call nobody ever answers, as a failure, after the timeout', () => {
    const results = listenFor('clientTools:result');
    invoke({ toolCallId: 't1', name: 'get_doc_overview' });

    vi.advanceTimersByTime(TIMEOUT_MS);

    expect(results.seen).toHaveLength(1);
    const detail = results.seen[0]!.detail as { copilotId: string; data: { toolCallId: string; isError: boolean; content: { text: string }[] } };
    expect(detail.copilotId).toBe('c1');
    expect(detail.data.toolCallId).toBe('t1');
    expect(detail.data.isError).toBe(true);
    const body = JSON.parse(detail.data.content[0]!.text) as { success: boolean; error: string };
    expect(body.success).toBe(false);
    expect(body.error).toContain('get_doc_overview');
    results.stop();
  });

  it('asks the tool again, once, if nothing answered by the retry time', () => {
    const invokes = listenFor('clientTools:invoke');
    invoke({ toolCallId: 't2', name: 'search_doc_text', input: { query: 'indemnify' } });
    invokes.seen.length = 0; // drop the one we dispatched ourselves

    vi.advanceTimersByTime(RETRY_AFTER_MS);

    expect(invokes.seen).toHaveLength(1);
    const retried = invokes.seen[0]!.detail as { data: { toolCallId: string; name: string; input: unknown } };
    expect(retried.data).toEqual({ toolCallId: 't2', name: 'search_doc_text', input: { query: 'indemnify' } });
    invokes.stop();
  });

  it('never double-fires: the retry it dispatches does not restart its own timers', () => {
    const invokes = listenFor('clientTools:invoke');
    const results = listenFor('clientTools:result');
    invoke({ toolCallId: 't3', name: 'read_doc_section' });

    vi.advanceTimersByTime(RETRY_AFTER_MS); // the one retry fires, and this watchdog sees it land back
    expect(invokes.seen.length).toBeGreaterThanOrEqual(1); // our own dispatch + the retry

    vi.advanceTimersByTime(TIMEOUT_MS - RETRY_AFTER_MS); // reach the original timeout, not a fresh one
    expect(results.seen).toHaveLength(1); // exactly one synthetic failure, not a retriggered cycle

    invokes.stop();
    results.stop();
  });

  it('does nothing once the real result arrives: no retry, no synthetic failure', () => {
    const invokes = listenFor('clientTools:invoke');
    const results = listenFor('clientTools:result');
    invoke({ toolCallId: 't4', name: 'get_doc_overview' });
    invokes.seen.length = 0;
    result('t4');
    results.seen.length = 0; // drop the real result we just dispatched ourselves

    vi.advanceTimersByTime(TIMEOUT_MS);

    expect(invokes.seen).toHaveLength(0); // no retry was ever dispatched
    expect(results.seen).toHaveLength(0); // and no synthetic failure follows a real result
    invokes.stop();
    results.stop();
  });

  it('ignores an envelope from another source, so it never answers for a tool it does not own', () => {
    const results = listenFor('clientTools:result');
    window.dispatchEvent(
      new CustomEvent('clientTools:invoke', {
        detail: { source: 'someone-else', type: 'clientTools:invoke', data: { toolCallId: 't5', name: 'x' } },
      }),
    );

    vi.advanceTimersByTime(TIMEOUT_MS);

    expect(results.seen).toHaveLength(0);
    results.stop();
  });

  // The tool hang on QA (16 Nov): "Search Doc Text" waited 4m45s with no retry and no failure. The
  // Ask tab unmounts on a switch to Playbook; its stop dropped the waiting call, and a copilot
  // mounted again replays a call under its own new id, which the failure never reached.
  it('keeps watching a call through an unmount, and answers it to the copilot that asked last', () => {
    const results = listenFor('clientTools:result');
    invoke({ toolCallId: 't9', name: 'search_doc_text' }, 'c1');
    stop();
    // the chat mounts again: a new copilot replays the call still in flight
    stop = startClientToolWatchdog();
    invoke({ toolCallId: 't9', name: 'search_doc_text' }, 'c2');
    vi.advanceTimersByTime(TIMEOUT_MS);
    const failure = results.seen.find((event) => event.detail.data?.toolCallId === 't9');
    results.stop();
    expect(failure?.detail.copilotId).toBe('c2');
    expect(failure?.detail.data.isError).toBe(true);
  });

  it('two chats mounted share one watch: a call is answered once, and a stop of one keeps the other listening', () => {
    const results = listenFor('clientTools:result');
    const stopOther = startClientToolWatchdog();
    invoke({ toolCallId: 't10', name: 'read_doc_section' });
    stopOther();
    vi.advanceTimersByTime(TIMEOUT_MS);
    expect(results.seen.filter((event) => event.detail.data?.toolCallId === 't10')).toHaveLength(1);
    results.stop();
  });
});
