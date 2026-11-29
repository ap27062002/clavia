// @vitest-environment happy-dom
// LB-1299, LB-1356: where Publish sends the link name. An owner's first publish carries it inside
// the publish call, which claims it before any version is written, so a taken name refuses the
// whole publish (obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact). A viewer
// who is not the owner, a Legal Admin included, sends none
// (obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view). `set_link_name` alone is
// left for an owner whose press publishes nothing (a live playbook with no link yet).
import { act, createElement, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const OWNER = 'u-owner'
const ADMIN = 'u-admin'
const TAKEN = 'Refused: This URL is already taken. Try another slug. Nothing was written.'

const calls = vi.hoisted(() => ({
  me: 'u-owner',
  publish: vi.fn(async (_input: { playbookKey: string; linkName?: string }) => ({ success: true })),
  edit: vi.fn(async (_input: { op: string; link_name?: string }) => ({ success: true })),
  toastError: vi.fn(),
}))

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    useSignedInUser: () => ({ userId: calls.me, name: 'Me', email: 'me@example.com', workspace: 'Acme', loading: false }),
    usePublishPlaybook: () => ({ publish: calls.publish }),
    usePlaybookEdit: () => ({ edit: calls.edit }),
    useSharingConfig: () => ({ enableArtifactSharing: true }),
    usePlaybookByUniqueName: () => ({ playbook: undefined, loading: false }),
    useUserNames: () => ({ names: new Map(), emails: new Map(), lookup: { names: new Map(), loading: false }, loading: false }),
    useUserSearch: () => ({ users: [], searching: false, fetchNextPage: () => undefined }),
  }
})
vi.mock('sonner', () => ({ toast: { error: calls.toastError, success: vi.fn() } }))
vi.mock('@/components/ui/tooltip', () => ({
  Tooltip: ({ children }: { children: ReactNode }) => children,
  TooltipTrigger: ({ children }: { children: ReactNode }) => children,
  TooltipContent: () => null,
}))

const { default: PublishPlaybookDialog } = await import('./PublishPlaybookDialog')

type Props = Parameters<typeof PublishPlaybookDialog>[0]
const draft = { id: 'pb-1', name: 'Vendor MSA', status: 'draft', versions: [] } as unknown as Props['pb']
// live, nothing changed since its one version, and no link yet
const liveNoLink = { id: 'pb-1', name: 'Vendor MSA', status: 'live', versions: [{ createdAt: 10 }], updatedAt: 10 } as unknown as Props['pb']
const row = { id: 'r1', playbook_key: 'pb-1', name: 'Vendor MSA', ownerUserId: OWNER } as unknown as Props['row']

let root: Root
let host: HTMLElement
const onPublished = vi.fn()

async function open(pb: Props['pb']) {
  await act(async () => {
    root.render(createElement(PublishPlaybookDialog, { pb, row, saveNow: async () => null, onPublished, onClose: () => undefined }))
  })
}

const publishButton = () =>
  [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => /^Publish( Changes)?$/.test(b.textContent?.trim() ?? ''))!

async function press() {
  await act(async () => {
    publishButton().click()
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  calls.me = OWNER
  calls.publish.mockReset().mockResolvedValue({ success: true })
  calls.edit.mockReset().mockResolvedValue({ success: true })
  calls.toastError.mockReset()
  onPublished.mockReset()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

describe('Publish sends the link name (LB-1299, LB-1356)', () => {
  it("an owner's first publish carries the link name inside the publish call, and sends no set_link_name", async () => {
    await open(draft)
    await press()
    expect(calls.publish).toHaveBeenCalledTimes(1)
    expect(calls.publish.mock.calls[0][0]).toEqual({ playbookKey: 'pb-1', linkName: expect.stringMatching(/^vendor-msa/) })
    expect(calls.edit.mock.calls.map(([input]) => input.op)).not.toContain('set_link_name')
    expect(calls.toastError).not.toHaveBeenCalled()
    expect(onPublished).toHaveBeenCalled()
  })

  it('a Legal Admin who is not the owner publishes with no link name, never sends set_link_name, and sees no refusal', async () => {
    calls.me = ADMIN
    await open(draft)
    await press()
    expect(calls.publish).toHaveBeenCalledTimes(1)
    expect(calls.publish.mock.calls[0][0].linkName).toBeUndefined()
    expect(calls.edit).not.toHaveBeenCalled()
    expect(calls.toastError).not.toHaveBeenCalled()
    expect(document.querySelector('.pbp-notice')).toBeNull()
    expect(onPublished).toHaveBeenCalled()
  })

  it('an owner whose press publishes nothing (live, no link yet) sends the name through set_link_name alone', async () => {
    await open(liveNoLink)
    await press()
    expect(calls.publish).not.toHaveBeenCalled()
    expect(calls.edit).toHaveBeenCalledTimes(1)
    expect(calls.edit.mock.calls[0][0]).toMatchObject({ op: 'set_link_name', link_name: expect.stringMatching(/^vendor-msa/) })
  })

  it('a Legal Admin on a live playbook with no link and nothing new has nothing to publish', async () => {
    calls.me = ADMIN
    await open(liveNoLink)
    expect(publishButton().getAttribute('aria-disabled')).toBe('true')
    await press()
    expect(calls.publish).not.toHaveBeenCalled()
    expect(calls.edit).not.toHaveBeenCalled()
    expect(onPublished).not.toHaveBeenCalled()
  })

  it('a taken name refuses the publish: its words in the dialog, the draft kept, nothing more sent', async () => {
    calls.publish.mockRejectedValue(new Error(TAKEN))
    await open(draft)
    await press()
    expect(calls.toastError).toHaveBeenCalledWith(TAKEN)
    expect(document.querySelector('.pbp-notice')?.textContent).toBe('This URL is already taken. Try another slug. Nothing was written.')
    expect(calls.edit).not.toHaveBeenCalled()
    expect(onPublished).not.toHaveBeenCalled()
    // still a first publish: the button reads Publish, and the name can still be edited
    expect(publishButton().textContent?.trim()).toBe('Publish')
  })
})
