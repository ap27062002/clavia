// The request pieces, on their own.
//
// WHY ONLY THESE FOUR. Everything in `common.tsx` that WRITES — StatusButton,
// AssigneeButton, FollowButton — calls `useUpdateRequestField`, which reaches the platform
// SDK through a provider the app mounts in `main.tsx`. Rendering those here would need that
// provider mocked, and a mocked write is a story about the mock rather than the component.
// They are left out deliberately rather than forgotten; see the note at the foot of this file.
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Due, FieldPicker, Source } from './common'
import type { RequestRow } from '@/data'

const meta: Meta = { title: 'Intake/Request pieces' }
export default meta

/** Enough of a request for the presentational pieces; they read three fields between them. */
const row = (over: Partial<RequestRow> = {}): RequestRow => ({
  id: 'e_demo',
  request_key: 'RQ-1112',
  title: 'Mutual NDA with Northwind Ltd',
  ...over,
})

const DAY = 864e5

export const DueDates: StoryObj = {
  name: 'Due — every reading',
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      {/* the four the component actually branches on, plus the two it does not */}
      <Due due={Date.now()} />
      <Due due={Date.now() + DAY} />
      <Due due={Date.now() - DAY} />
      <Due due={Date.now() + 9 * DAY} />
      {/* late, and late-but-closed: the second must NOT read as late */}
      <Due due={Date.now() - 6 * DAY} />
      <Due due={Date.now() - 6 * DAY} done />
      <Due />
    </div>
  ),
}

export const Sources: StoryObj = {
  name: 'Source — the channels, and one with no logo',
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      {['outlook', 'teams', 'slack', 'salesforce', 'gmail', 'form', undefined].map((s) => (
        <Source key={s ?? 'none'} r={row({ source: s })} />
      ))}
    </div>
  ),
}

export const Picker: StoryObj = {
  name: 'FieldPicker — set, empty, and clearable',
  render: function Render() {
    // real state, so the tick and the label move as they do on the request page
    const [type, setType] = useState<string | undefined>('nda')
    const [waiting, setWaiting] = useState<string | undefined>(undefined)
    const types = [
      { code: 'nda', label: 'NDA' },
      { code: 'contract_review', label: 'Contract review' },
      { code: 'advice', label: 'Advice' },
    ]
    const sides = [
      { code: 'requester', label: 'the requester' },
      { code: 'counterparty', label: 'the counterparty' },
      { code: 'legal', label: 'legal' },
    ]
    return (
      <div style={{ display: 'grid', gap: 14, maxWidth: 320 }}>
        <FieldPicker value={type} options={types} onPick={setType} placeholder="Set a type" />
        {/* empty, and clearable — the two states the request page relies on */}
        <FieldPicker
          value={waiting}
          options={sides}
          onPick={setWaiting}
          onClear={() => setWaiting(undefined)}
          placeholder="Nobody"
        />
        <FieldPicker value={type} options={types} onPick={setType} disabled />
      </div>
    )
  },
}

// NOT STORIED, and each for the same reason: it writes.
//   StatusButton, AssigneeButton, FollowButton — `useUpdateRequestField` → the SDK's
//   `useExecuteWorkflowNodeMutation`, which needs `AppBuilderProvider`.
//   useDatePicker — a hook over a hidden input; its behaviour is `showPicker()`, which a
//   story cannot show standing still.
// Storying them means deciding what a mocked automation reply looks like, which is a bigger
// question than this file.
