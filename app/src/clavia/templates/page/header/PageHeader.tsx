// SHELL — the template page's header, left to right (feat.template-page.scope.header,
// pm:request-2026-11-26-templates.md 9.3): ‹ Back to Templates; Name ▾; Edit with Chat (F); then Share and Comments
// (D), Open in Word in Word mode or Download in Clavia mode (E), Publish or Published (B), and × Close. Drawn as the
// prototype's full-screen template header (template-chat.js tplRender on artifacts.js openArtifact: .deck-top).
// The status · type · version line is off, as in the prototype (modules.js "the list already says all four").
// Each control is its area's own component and shows only to who may use it. Beside a chat this row is not drawn:
// the chat panel's header carries the page's controls (BesideActions).
import EditWithChatButton from '@/clavia/templates/chat/EditWithChatButton'
import NameMenu from '@/clavia/templates/page/header/NameMenu'
import PublishButton from '@/clavia/templates/page/header/PublishButton'
import { BackButton, CloseButton } from '@/clavia/templates/page/header/HeadButtons'
import CommentsButton from '@/clavia/templates/page/review/CommentsButton'
import ShareButton from '@/clavia/templates/page/review/ShareButton'
import WordButton from '@/clavia/templates/page/word/WordButton'

export default function PageHeader({ onClose }: { onClose: () => void }) {
  return (
    <header className="deck-top mx-tpl-bar tpl-head">
      <div className="deck-top-lead">
        <BackButton onClick={onClose} />
      </div>
      <div className="deck-top-l">
        <div className="deck-title">
          <NameMenu />
        </div>
        <EditWithChatButton />
      </div>
      <div className="deck-top-actions">
        <ShareButton />
        <CommentsButton />
        <WordButton />
        <PublishButton />
        <CloseButton onClick={onClose} />
      </div>
    </header>
  )
}
