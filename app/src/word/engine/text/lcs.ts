export type Pair = [number, number];

// beyond this the table no longer fits in memory on a phone-class task pane
const MAX_CELLS = 8e6;

/**
 * Longest-common-subsequence alignment of two lists: the matched index pairs, in order. The shared
 * head and tail are matched first, so a long clause with one small edit stays fast.
 */
export function lcsPairs<TItem>(
  left: TItem[],
  right: TItem[],
  isEqual: (leftItem: TItem, rightItem: TItem) => boolean,
): Pair[] {
  let prefix = 0;
  while (prefix < left.length && prefix < right.length && isEqual(left[prefix], right[prefix])) {
    prefix++;
  }
  let suffix = 0;
  while (
    suffix < left.length - prefix &&
    suffix < right.length - prefix &&
    isEqual(left[left.length - 1 - suffix], right[right.length - 1 - suffix])
  ) {
    suffix++;
  }
  const pairs: Pair[] = [];
  for (let index = 0; index < prefix; index++) pairs.push([index, index]);
  pairs.push(...middlePairs({ left, right, isEqual, prefix, suffix }));
  for (let index = suffix; index > 0; index--) {
    pairs.push([left.length - index, right.length - index]);
  }
  return pairs;
}

export function lcsLen(left: string[], right: string[]): number {
  return lcsPairs(left, right, (leftItem, rightItem) => leftItem === rightItem).length;
}

interface MiddleArgs<TItem> {
  left: TItem[];
  right: TItem[];
  isEqual: (leftItem: TItem, rightItem: TItem) => boolean;
  prefix: number;
  suffix: number;
}

function middlePairs<TItem>({ left, right, isEqual, prefix, suffix }: MiddleArgs<TItem>): Pair[] {
  const rows = left.length - prefix - suffix;
  const columns = right.length - prefix - suffix;
  if (rows <= 0 || columns <= 0) return [];
  if (rows * columns > MAX_CELLS) {
    throw new Error(`Clause too large to compare (${String(rows)}x${String(columns)} tokens).`);
  }
  const width = columns + 1;
  const table = new Uint16Array((rows + 1) * (columns + 1));
  for (let row = rows - 1; row >= 0; row--) {
    for (let column = columns - 1; column >= 0; column--) {
      table[row * width + column] = isEqual(left[prefix + row], right[prefix + column])
        ? table[(row + 1) * width + column + 1] + 1
        : Math.max(table[(row + 1) * width + column], table[row * width + column + 1]);
    }
  }
  const pairs: Pair[] = [];
  let row = 0;
  let column = 0;
  while (row < rows && column < columns) {
    const matches = isEqual(left[prefix + row], right[prefix + column]);
    if (matches && table[row * width + column] === table[(row + 1) * width + column + 1] + 1) {
      pairs.push([prefix + row, prefix + column]);
      row++;
      column++;
    } else if (table[(row + 1) * width + column] >= table[row * width + column + 1]) {
      row++;
    } else {
      column++;
    }
  }
  return pairs;
}
