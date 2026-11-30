// SHELL — the template page's header row, left to right (feat.template-page.scope.header): status, type and
// version; Name ▾; Edit with Chat (F); Share and Comments (D); Download in Clavia mode, Open in Word in Word mode (E); Publish (B); Use Template (E).
// Each control is its area's own component and shows only to who may use it.
import { useNavigate } from 'react-router-dom'
import { typeLabel, versionNumber } from '@/clavia/data/templates'
import { DocStatus } from '@/clavia/shared/cells'
import EditWithChatButton from '@/clavia/templates/chat/EditWithChatButton'
import { usePage } from '@/clavia/templates/page/context'
import NameMenu from '@/clavia/templates/page/header/NameMenu'
import PublishButton from '@/clavia/templates/page/header/PublishButton'
import CommentsButton from '@/clavia/templates/page/review/CommentsButton'
import ShareButton from '@/clavia/templates/page/review/ShareButton'
import WordButton from '@/clavia/templates/page/word/WordButton'

export default function PageHeader() {
  const { t, can } = usePage()
  const navigate = useNavigate()
  return (
    <div className="mx-tpl-bar">
      <span className="mx-tpl-kind">
        <DocStatus st={t.status === 'published' ? 'live' : t.status} />
        <span className="mx-dot">{typeLabel(t.type)}</span>
        <span className="mx-dot">v{versionNumber(t)}</span>
      </span>
      <NameMenu />
      <span className="pb-grow" />
      <EditWithChatButton />
      <ShareButton />
      <CommentsButton />
      <WordButton />
      <PublishButton />
      {can('use') && (
        <button className="btn btn--primary" type="button" onClick={() => navigate(`/templates/${t.id}/use`)}>
          Use Template
        </button>
      )}
    </div>
  )
}
