// A fake Clavia for the Word test page (/word/dev): it answers the add-in's live sync calls
// (`Legal Document | Word Add-in`: find, apply, changes, comments) from an in-memory request page,
// so the loop in src/word/live runs end to end with no platform. It is a stand-in, far simpler than
// the real merge: the page is a list of paragraphs, one edit is the run of paragraphs between the
// first and last ones that differ from Word, and comments are matched by Word's id once linked.
//
// The page's words may carry tracked marks the way the add-in receives them: {+inserted+} and
// {-deleted-}. Dev only: nothing outside src/word/dev imports this.

import type { WordAddinComment, WordAddinSyncInput, WordAddinSyncResult } from '@/data/automationTypes';
import { paragraphKey } from '@/word/live/plan';
import type { AddinParagraph, AddinRun } from '@/word/live/protocol';
import { readFakeFile } from './fakeWord/file';

export interface FakeThread {
  id: string;
  author: string;
  text: string;
  quote: string;
  resolved: boolean;
  replies: { author: string; text: string }[];
  /** Word's id for it, once Word has it */
  wordId?: string;
  /** removed on the page: Word is asked to delete it */
  removed?: boolean;
  /** changed on the page since Word last sent its comments: the page's state wins */
  dirty?: boolean;
}

/** The page's words without the tracked marks, as Word shows them (deleted words too). */
export const plainOf = (p: string) => p.replace(/\{\+|\+\}|\{-|-\}/g, '');

const words = (list: string[]) => list.filter((t) => t.trim());
const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

/** A page paragraph as the add-in's runs: plain words, {+inserted+} and {-deleted-}. */
export function runsOf(p: string, by: string): AddinRun[] {
  const runs: AddinRun[] = [];
  for (const part of p.split(/(\{\+[\s\S]*?\+\}|\{-[\s\S]*?-\})/)) {
    if (!part) continue;
    const ins = /^\{\+([\s\S]*)\+\}$/.exec(part);
    const del = /^\{-([\s\S]*)-\}$/.exec(part);
    if (ins?.[1]) runs.push({ t: ins[1], mark: 'ins', by });
    else if (del?.[1]) runs.push({ t: del[1], mark: 'del', by });
    else if (!ins && !del) runs.push({ t: part });
  }
  return runs;
}

export class FakeClavia {
  /** the request page's paragraphs */
  page: string[];
  /** Word's paragraphs as Word last sent them; null before the first apply */
  base: string[] | null = null;
  threads: FakeThread[] = [];
  /** the newest first */
  log: string[] = [];
  /** the next n applies answer busy, to try the add-in's retry */
  busyNext = 0;
  /** who is typing on the page */
  readonly pageUser: string;
  /** whose name Word puts on what the add-in writes */
  readonly wordUser: string;
  version = 0;
  private listeners = new Set<() => void>();
  private nextId = 1;

  constructor(page: string[], options: { pageUser: string; wordUser: string }) {
    this.page = words(page);
    this.pageUser = options.pageUser;
    this.wordUser = options.wordUser;
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  changed() {
    this.version++;
    for (const listener of this.listeners) listener();
  }

  private note(line: string) {
    const at = new Date().toLocaleTimeString();
    this.log = [`${at}  ${line}`, ...this.log].slice(0, 60);
    this.changed();
  }

  /** What Word shows for a page author's words: their name in front, unless they are the Word user. */
  private say(author: string, text: string) {
    return !author || author === this.wordUser ? text : `${author}: ${text}`;
  }

  // ── the page's own actions (the dev panel's buttons) ──

  answerBusy(n: number) {
    this.busyNext = n;
    this.note(`the next ${n} applies answer busy`);
  }

  setPage(paragraphs: string[]) {
    this.page = words(paragraphs);
    this.note('page saved');
  }

  addThread(quote: string, text: string) {
    this.threads.push({ id: `t${this.nextId++}`, author: this.pageUser, text, quote, resolved: false, replies: [], dirty: true });
    this.note(`page: new comment on "${quote.slice(0, 30)}"`);
  }

  setResolved(id: string, resolved: boolean) {
    const t = this.threads.find((x) => x.id === id);
    if (!t) return;
    t.resolved = resolved;
    t.dirty = true;
    this.note(`page: ${resolved ? 'resolved' : 'reopened'} ${id}`);
  }

  reply(id: string, text: string) {
    const t = this.threads.find((x) => x.id === id);
    if (!t) return;
    t.replies.push({ author: this.pageUser, text });
    t.dirty = true;
    this.note(`page: replied on ${id}`);
  }

  remove(id: string) {
    const t = this.threads.find((x) => x.id === id);
    if (!t) return;
    if (t.wordId) t.removed = true;
    else this.threads = this.threads.filter((x) => x !== t);
    this.note(`page: deleted ${id}`);
  }

  // ── the add-in's calls ──

  call = async (input: WordAddinSyncInput): Promise<WordAddinSyncResult> => {
    // a call takes a moment, as a real one does
    await new Promise((resolve) => setTimeout(resolve, 150));
    let out: WordAddinSyncResult;
    if (input.op === 'find') out = { ok: true, documentId: 'dev-document', title: 'Mutual NDA (fake)', readOnly: false, live: true };
    else if (input.op === 'apply') out = this.apply(input.fileB64, input.comments === true);
    else if (input.op === 'changes') out = this.changes();
    else out = this.comments(input.word);
    const counts =
      input.op === 'changes'
        ? ` edits ${out.edits?.length ?? 0}${out.needApply ? ', needApply' : ''}`
        : input.op === 'comments'
          ? ` ops ${(out.ops ?? []).map((o) => (o as { op: string }).op).join(', ') || 'none'}`
          : out.busy
            ? ' busy'
            : '';
    this.note(`${input.op}${input.op === 'apply' && input.comments ? ' (comments)' : ''} → ${out.ok ? 'ok' : out.busy ? '' : 'refused'}${counts}`);
    return out;
  };

  private apply(fileB64: string, comments: boolean): WordAddinSyncResult {
    if (this.busyNext > 0) {
      this.busyNext--;
      return { ok: false, busy: true };
    }
    const file = readFakeFile(fileB64);
    if (!file) return { ok: false, error: 'not a fake Word file' };
    const word = words(file.paragraphs);
    // Word's words come onto the page when Word changed and the page has nothing of its own
    // waiting for Word (a page edit waiting wins here; the real merge works paragraph by paragraph)
    if (this.base === null || (!same(word, this.base) && same(this.page.map(plainOf), this.base))) this.page = word;
    this.base = word;
    if (comments) this.takeComments(file.comments);
    this.changed();
    return { ok: true, action: 'merged' };
  }

  private takeComments(word: WordAddinComment[]) {
    for (const w of word) {
      let t = this.threads.find((x) => x.wordId === w.id);
      if (!t) {
        t = this.threads.find(
          (x) => !x.wordId && !x.removed && (w.text === x.text || w.text === this.say(x.author, x.text)) && norm(w.quote) === norm(x.quote),
        );
        if (t) t.wordId = w.id;
      }
      if (!t) {
        this.threads.push({ id: `t${this.nextId++}`, author: w.author, text: w.text, quote: w.quote, resolved: w.resolved, replies: w.replies, wordId: w.id });
        continue;
      }
      if (t.removed) continue;
      const replies = t.replies.map((r) => this.say(r.author, r.text));
      const inWord = w.resolved === t.resolved && replies.every((r) => w.replies.some((x) => x.text === r));
      if (t.dirty) {
        if (inWord) t.dirty = false;
      } else {
        t.resolved = w.resolved;
        t.replies = w.replies;
      }
    }
    // gone from Word: deleted there, or the page's delete was made
    const ids = new Set(word.map((w) => w.id));
    this.threads = this.threads.filter((t) => !t.wordId || ids.has(t.wordId));
  }

  private changes(): WordAddinSyncResult {
    if (this.base === null) return { ok: true, needApply: true, edits: [], reason: 'send Word’s file first' };
    const page = this.page;
    const plain = page.map(plainOf);
    const w = this.base;
    let head = 0;
    while (head < plain.length && head < w.length && plain[head] === w[head]) head++;
    let tail = 0;
    while (tail < plain.length - head && tail < w.length - head && plain[plain.length - 1 - tail] === w[w.length - 1 - tail]) tail++;
    if (head === plain.length && plain.length === w.length) return { ok: true, edits: [], inStep: true };
    const middle = page.slice(head, page.length - tail);
    const wordWas = w.slice(head, w.length - tail);
    const anchor = (t: string | undefined) => (t === undefined ? null : { blockId: '', text: t, key: paragraphKey(t) });
    const paragraphs: AddinParagraph[] = middle.map((p) => ({ style: 'Normal', runs: runsOf(p, this.pageUser) }));
    const kind = middle.length ? (wordWas.length ? 'replace' : 'insert') : 'delete';
    return {
      ok: true,
      hasEdits: true,
      edits: [{ kind, wordWas, after: anchor(head ? w[head - 1] : undefined), before: anchor(tail ? w[w.length - tail] : undefined), paragraphs }],
    };
  }

  private comments(word: WordAddinComment[]): WordAddinSyncResult {
    const ops: Record<string, unknown>[] = [];
    for (const t of this.threads) {
      if (!t.wordId) {
        if (!t.removed)
          ops.push({
            op: 'add',
            quote: t.quote,
            search: t.quote,
            occurrence: 0,
            text: this.say(t.author, t.text),
            resolved: t.resolved,
            replies: t.replies.map((r) => this.say(r.author, r.text)),
          });
        continue;
      }
      const w = word.find((x) => x.id === t.wordId);
      if (!w) continue;
      if (t.removed) {
        ops.push({ op: 'delete', id: w.id });
        continue;
      }
      if (!t.dirty) continue;
      if (w.resolved !== t.resolved) ops.push({ op: t.resolved ? 'resolve' : 'reopen', id: w.id });
      for (const r of t.replies) {
        const text = this.say(r.author, r.text);
        if (!w.replies.some((x) => x.text === text || x.text === r.text)) ops.push({ op: 'reply', id: w.id, text });
      }
    }
    return { ok: true, ops, waits: [], hasOps: ops.length > 0 };
  }
}
