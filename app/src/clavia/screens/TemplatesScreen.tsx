import { Route, Routes } from 'react-router-dom'
import CreateNewTemplatePage from '@/clavia/templates/chat/CreateNewTemplatePage'
import TemplatesListScreen from '@/clavia/templates/list/TemplatesListScreen'
import { DeleteDialogHost } from '@/clavia/templates/list/DeleteDialog'
import PageShell from '@/clavia/templates/page/PageShell'
import UseTemplatePage from '@/clavia/templates/use/UseTemplatePage'
import { useTemplateCalls } from '@/data/templateCall'

export default function TemplatesScreen() {
  // the Templates api calls the server through this app's provider (LB-1544)
  useTemplateCalls()
  return (
    <>
      {/* area A: the Delete dialog, asked for from the row ⋯ or from Name ▾ on the template page */}
      <DeleteDialogHost />
      <Routes>
        <Route index element={<TemplatesListScreen />} />
        <Route path="new" element={<CreateNewTemplatePage />} />
        <Route path=":templateId" element={<PageShell />} />
        <Route path=":templateId/use" element={<UseTemplatePage />} />
      </Routes>
    </>
  )
}
