// legal-template-version.publish.r.a-lost-answer-looks-again: when the answer to Publish vN is lost (a timeout,
// a 502 or a 504, anything that is not a refusal), the page keeps showing that it is still publishing and reads
// the template again for up to 30 seconds. When version N is there, in use since the press, it says
// "vN is published." as for an answer; only when it is still not there does it say the publish did not go through.
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, type Template } from '@/clavia/data/templates'

export const LOOK_FOR_MS = 30_000
export const LOOK_EVERY_MS = 1_000

/** Did a publish of version `number`, pressed at `pressedAt`, land? */
export const landed = (t: Template | undefined, number: number, pressedAt: string) => {
  const v = t && publishedVersion(t)
  return !!v && v.number === number && (v.publishedOn ?? '') >= pressedAt && t!.status === 'published'
}

export async function lookAgain(
  id: string,
  number: number,
  pressedAt: string,
  {
    read = () => findTemplate(useTemplateStore.getState(), id),
    wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)),
    forMs = LOOK_FOR_MS,
    everyMs = LOOK_EVERY_MS,
  }: { read?: () => Template | undefined; wait?: (ms: number) => Promise<void>; forMs?: number; everyMs?: number } = {},
): Promise<boolean> {
  for (let waited = 0; waited <= forMs; waited += everyMs) {
    if (landed(read(), number, pressedAt)) return true
    if (waited + everyMs > forMs) break
    await wait(everyMs)
  }
  return false
}
