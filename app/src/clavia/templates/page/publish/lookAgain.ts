// legal-template-version.publish.r.a-lost-answer-looks-again: when the answer to Publish vN is lost (a timeout,
// a 502 or a 504, anything that is not a refusal), the page keeps showing that it is still publishing and reads
// the template again for up to 30 seconds. When version N is there and in use it says "vN is published." as for
// an answer; only when it is still not there does it say the publish did not go through.
// LB-1546: "reads the template again" is Read get, the server's answer, not the in-memory store.
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import { callTemplate } from '@/data/templateCall'

export const LOOK_FOR_MS = 30_000
export const LOOK_EVERY_MS = 1_000

/** Did a publish of version `number` land? The template is Published with that version in use. */
export const landed = (a: GetAnswer | undefined, number: number) => a?.template?.status === 'published' && a.template.publishedVersion === number

const readGet = (templateId: string) => callTemplate<GetAnswer>(LEGAL_TEMPLATE_READ, { op: 'get', templateId })

export async function lookAgain(
  templateId: string,
  number: number,
  {
    read = () => readGet(templateId),
    wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)),
    forMs = LOOK_FOR_MS,
    everyMs = LOOK_EVERY_MS,
  }: { read?: () => Promise<GetAnswer | undefined>; wait?: (ms: number) => Promise<void>; forMs?: number; everyMs?: number } = {},
): Promise<boolean> {
  for (let waited = 0; waited <= forMs; waited += everyMs) {
    // a read that fails too is no answer yet: look again
    if (landed(await read().catch(() => undefined), number)) return true
    if (waited + everyMs > forMs) break
    await wait(everyMs)
  }
  return false
}
