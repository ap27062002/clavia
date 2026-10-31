// The saved copy is compressed for browser storage: 'Z' + base64(gzip(json)), or 'J' + json where
// CompressionStream is missing or fails. A bare JSON string is read too.

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function fromBase64(encoded: string): Uint8Array<ArrayBuffer> {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export async function pack(value: unknown): Promise<string> {
  const json = JSON.stringify(value);
  try {
    if (typeof CompressionStream === 'undefined') return `J${json}`;
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
    const buffer = await new Response(stream).arrayBuffer();
    return `Z${toBase64(new Uint8Array(buffer))}`;
  } catch {
    return `J${json}`;
  }
}

/** The stored value parsed; throws on a corrupt entry, which the caller treats as no copy. */
export async function unpack(stored: string | null): Promise<unknown> {
  if (!stored) return null;
  if (stored[0] === 'J') return JSON.parse(stored.slice(1)) as unknown;
  if (stored[0] === 'Z') {
    const bytes = fromBase64(stored.slice(1));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return JSON.parse(await new Response(stream).text()) as unknown;
  }
  return JSON.parse(stored) as unknown;
}
