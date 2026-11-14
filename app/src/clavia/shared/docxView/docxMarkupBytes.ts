// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/utils/docxMarkupBytes.ts).

const END_OF_DIRECTORY_SIGNATURE = 0x06054b50
const DIRECTORY_ENTRY_SIGNATURE = 0x02014b50
const END_OF_DIRECTORY_SIZE = 22
const MAX_ARCHIVE_COMMENT = 0xffff
const DIRECTORY_ENTRY_SIZE = 46
// a size field holding this means the real number lives in a zip64 extra field, i.e. the part
// is 4GB or more — far past any budget, so it is read as exactly that rather than parsed
const ZIP64_PLACEHOLDER = 0xffffffff

function findEndOfDirectory(view: DataView): number | undefined {
  const lowest = Math.max(0, view.byteLength - END_OF_DIRECTORY_SIZE - MAX_ARCHIVE_COMMENT)
  for (let offset = view.byteLength - END_OF_DIRECTORY_SIZE; offset >= lowest; offset -= 1) {
    if (view.getUint32(offset, true) === END_OF_DIRECTORY_SIGNATURE) return offset
  }
  return undefined
}

/**
 * Total UNCOMPRESSED size of the xml parts in a docx, read from the zip's central directory
 * without inflating anything. `undefined` when the bytes are not a readable zip.
 *
 * This is what a docx costs to render: docx-preview parses every xml part on the main thread
 * and builds one DOM node per element, so the work follows the markup, not the file size.
 * Images are excluded — they add bytes but almost no work.
 */
export function docxMarkupBytes(buffer: ArrayBuffer): number | undefined {
  const view = new DataView(buffer)
  const end = findEndOfDirectory(view)
  if (end === undefined) return undefined

  const entryCount = view.getUint16(end + 10, true)
  let offset = view.getUint32(end + 16, true)
  let total = 0
  const decoder = new TextDecoder()

  for (let entryIndex = 0; entryIndex < entryCount; entryIndex += 1) {
    if (offset + DIRECTORY_ENTRY_SIZE > view.byteLength) return undefined
    if (view.getUint32(offset, true) !== DIRECTORY_ENTRY_SIGNATURE) return undefined
    const uncompressedSize = view.getUint32(offset + 24, true)
    const nameLength = view.getUint16(offset + 28, true)
    const extraLength = view.getUint16(offset + 30, true)
    const commentLength = view.getUint16(offset + 32, true)
    const nameStart = offset + DIRECTORY_ENTRY_SIZE
    if (nameStart + nameLength > view.byteLength) return undefined
    const name = decoder.decode(new Uint8Array(buffer, nameStart, nameLength))
    if (name.endsWith('.xml')) {
      if (uncompressedSize === ZIP64_PLACEHOLDER) return Number.POSITIVE_INFINITY
      total += uncompressedSize
    }
    offset = nameStart + nameLength + extraLength + commentLength
  }
  return total
}
