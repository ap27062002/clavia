// A fake Word that fails on purpose, for the tests of what the engines say when Word stops part
// way (LB-618): the k-th context.sync of the coming Word.runs fails after doing its work, before
// doing it, or never answers.

export type FailWay = 'after' | 'before' | 'hang';

export const hostError = () =>
  Object.assign(new Error('GeneralException'), { name: 'RichApi.Error', code: 'GeneralException' });

type RunBatch = (context: unknown) => Promise<unknown>;

/** Wraps the installed fake `Word` so its k-th sync fails `way`; answers how many syncs ran. */
export function failAtSync(k: number, way: FailWay): () => number {
  const holder = globalThis as unknown as { Word: { run: (batch: RunBatch) => Promise<unknown> } };
  const word = holder.Word;
  const realRun = word.run.bind(word);
  let count = 0;
  holder.Word = new Proxy(word, {
    get(target, property) {
      if (property !== 'run') return Reflect.get(target, property);
      return (batch: RunBatch) =>
        realRun((context: unknown) => {
          const ctx = context as { sync: () => Promise<void>; waiting: unknown[] };
          const sync = ctx.sync;
          ctx.sync = async () => {
            count++;
            if (count !== k) return sync();
            if (way === 'hang') return new Promise<void>(() => {});
            if (way === 'before') {
              ctx.waiting = [];
              throw hostError();
            }
            await sync();
            throw hostError();
          };
          return batch(context);
        });
    },
  });
  return () => count;
}

export const timeout = <T,>(work: Promise<T>, ms: number) =>
  Promise.race([work, new Promise<'TIMEOUT'>((resolve) => setTimeout(() => resolve('TIMEOUT'), ms))]);
