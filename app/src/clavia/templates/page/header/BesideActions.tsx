// SHELL — the template page's controls in the chat panel's header while it is open beside its chat, left to right
// as the prototype has them (artifacts.js openArtifact beside a chat): the version picker (v3 ⌄), Comments, Publish.
// The panel keeps its own mark, name, full screen and ×; Edit with Chat is left out (the chat is already open), and
// Share, Download and Name ▾ stay on the full page. Drawn through a portal into the slot the panel gives
// (besideSlot.ts), inside the page's context.
import { createPortal } from 'react-dom'
import PublishButton from '@/clavia/templates/page/header/PublishButton'
import { useBesideHeaderSlot } from '@/clavia/templates/page/header/besideSlot'
import CommentsButton from '@/clavia/templates/page/review/CommentsButton'
import VersionPicker from '@/clavia/templates/page/versions/VersionPicker'

export default function BesideActions() {
  const slot = useBesideHeaderSlot()
  if (!slot) return null
  return createPortal(
    <>
      <VersionPicker />
      <CommentsButton />
      <PublishButton />
    </>,
    slot,
  )
}
