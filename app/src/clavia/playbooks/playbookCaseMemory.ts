// The conversation a playbook was last worked in is kept per browser and per person, under
// `lb.playbookCase.<playbookKey>.<userId>` (PlaybookAgentThread's CASE_KEY: keep the two in step).
// Its own reads and writes stay in PlaybookAgentThread; this file is what other screens need,
// without loading that lazily loaded page.

const PREFIX = 'lb.playbookCase.'

/** A deleted conversation is remembered for no playbook any more, for any person on this browser, so the next
 *  Edit with chat never opens it (obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id, LB-1171). */
export function forgetChatEverywhere(caseId: string) {
  try {
    const gone: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith(PREFIX) && localStorage.getItem(key) === caseId) gone.push(key)
    }
    gone.forEach((key) => localStorage.removeItem(key))
  } catch {
    // storage blocked: nothing was kept
  }
}
