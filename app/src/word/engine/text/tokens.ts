import { fold } from './normalize';

export interface Token {
  t: string;
  s: number;
  e: number;
  ws: boolean;
  filler: boolean;
}

// a run of the same punctuation mark is one token, so a blank '____' counts once; letters and
// digits split ('OBLIGATIONS20' -> 'OBLIGATIONS', '20') so a glued section number is still seen
const TOKEN_RE = /\s+|[A-Za-z\xc0-ɏЀ-ӿ]+|[0-9]+|([^\sA-Za-z0-9\xc0-ɏЀ-ӿ])\1*/g;

/** Blanks and leaders that carry no wording: '____', '....', '----', '…'. */
export function isFiller(token: string): boolean {
  return /^_+$/.test(token) || /^([.\-*=~—–…])\1{2,}$/.test(token) || token === '…';
}

/** Words, punctuation and whitespace, each with its offsets so exact substrings can be cut. */
export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  TOKEN_RE.lastIndex = 0;
  let match = TOKEN_RE.exec(text);
  while (match !== null) {
    const value = match[0];
    tokens.push({
      t: value,
      s: match.index,
      e: match.index + value.length,
      ws: /^\s/.test(value),
      filler: isFiller(value),
    });
    match = TOKEN_RE.exec(text);
  }
  return tokens;
}

/** Lower-case words only, used to FIND a clause: punctuation ignored. */
export function wordKeys(text: string): string[] {
  return (
    fold(text)
      .toLowerCase()
      .match(/[a-z0-9\xc0-ɏЀ-ӿ]+/g) ?? []
  );
}
