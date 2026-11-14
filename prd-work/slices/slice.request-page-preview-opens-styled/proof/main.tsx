// ?case=stored: a version with its own Word file (drawn at once). ?case=build: the newest version with
// no Word file of its own (an uploaded PDF), so its Word file is made from the live doc (mocked, buildMs).
import { createRoot } from 'react-dom/client'
import '@/clavia/clavia.css'
import VersionDocxView from '@/clavia/intake/VersionDocxView'

const q = new URLSearchParams(location.search)
const which = q.get('case') ?? 'stored'
;(window as unknown as { __mock: unknown }).__mock = { revision: 3, buildMs: Number(q.get('buildMs') ?? 2500), builtUrl: '/sample.docx?made' }
const doc = { id: 'doc-1', artifactId: which === 'build' ? 'art-1' : undefined, wordSessions: [] } as never
const ver = (which === 'build'
  ? { name: 'v1', by: 'x', when: '2026-11-14T00:00:00Z', file: 'MSA.pdf', url: '/sample.pdf', position: 1, n: 1, revision: 3, hasText: true }
  : { name: 'v1', by: 'x', when: '2026-11-14T00:00:00Z', file: 'MSA.docx', url: '/sample.docx', position: 1, n: 1, revision: 3, hasText: true }) as never

createRoot(document.getElementById('root')!).render(
  <div className="rqp-scroll is-frame" style={{ height: 900, width: 700, display: 'flex', flexDirection: 'column' }}>
    <VersionDocxView
      doc={doc}
      ver={ver}
      latest
      label="v1"
      userId={`u-${Date.now()}`}
      fallback={
        <div id="plain" className="rqp-page">
          <p>The Supplier shall provide the Services to the Customer with reasonable skill and care.</p>
        </div>
      }
    />
  </div>,
)
