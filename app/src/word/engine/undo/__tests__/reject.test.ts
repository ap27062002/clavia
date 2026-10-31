import { describe, expect, it } from 'vitest';
import type { Collected } from '../collect';
import { rejectOurs } from '../reject';
import type { Trace } from '../trace';

const collectedOf = (ours: number[], runWindow: Collected['runWindow'] = null): Collected => ({
  ours,
  formatOurs: [],
  runWindow,
});

function fakeProxies(count: number, refuseAt?: number) {
  const rejectedPositions: number[] = [];
  const proxies = Array.from({ length: count }, (_unused, position) => ({
    reject: () => {
      if (position === refuseAt) throw new Error('GeneralException');
      rejectedPositions.push(position);
    },
  }));
  return { proxies, rejectedPositions };
}

const context = { sync: () => Promise.resolve() };

describe('rejectOurs', () => {
  it('reports every reject that landed when Word refuses a later one', async () => {
    const trace: Trace = [];
    const { proxies, rejectedPositions } = fakeProxies(3, 0);
    const outcome = await rejectOurs(
      { context, paragraphs: [], proxies, collected: collectedOf([0, 1, 2]) },
      'A. Attorney',
      true,
      trace,
    );
    // last to first: 2 and 1 land, 0 is refused
    expect(rejectedPositions).toEqual([2, 1]);
    expect(outcome.rejected).toBe(2);
    expect(outcome.stopped).toContain('GeneralException');
  });

  it('a leftover sweep that fails leaves the finished undo reported as finished', async () => {
    const trace: Trace = [];
    const { proxies } = fakeProxies(2);
    const paragraphs = [
      {
        getTrackedChanges: () => ({
          load: () => undefined,
          get items(): never {
            throw new Error('PropertyNotLoaded');
          },
        }),
      },
    ];
    const outcome = await rejectOurs(
      {
        context,
        paragraphs,
        proxies,
        collected: collectedOf([0, 1], { t0: 0, t1: 10 }),
      },
      'A. Attorney',
      true,
      trace,
    );
    expect(outcome).toEqual({ rejected: 2 });
  });
});
