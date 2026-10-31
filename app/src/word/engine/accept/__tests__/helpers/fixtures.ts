import { wordsOf } from '../../pure/acceptText';
import type { ChangeInfo, ParaView } from '../../types';

/** A paragraph with no pending changes: all three views read the same. */
export function paraOf(index: number, text: string): ParaView {
  const words = wordsOf(text);
  return {
    index,
    display: text,
    current: text,
    original: text,
    currentWords: words,
    displayWords: words,
    originalWords: words,
  };
}

export function parasOf(texts: string[]): ParaView[] {
  return texts.map((text, index) => paraOf(index, text));
}

/** An insertion by the other party sitting at `off` in paragraph `para`'s displayed text. */
export function insertionAt(para: number, display: string, text: string): ChangeInfo {
  const off = display.indexOf(text);
  if (off < 0) throw new Error(`"${text}" is not in the paragraph`);
  return {
    para,
    type: 'Added',
    author: 'Counterparty',
    date: '2026-10-01T00:00:00.000Z',
    text,
    isIns: true,
    isDel: false,
    isFmt: false,
    off,
    len: text.length,
    cross: false,
    inSpan: true,
    key: `Added|Counterparty|2026-10-01T00:00:00.000Z|${text}`,
    mine: false,
    probe: false,
  };
}
