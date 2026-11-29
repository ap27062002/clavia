import { Route, Routes } from 'react-router-dom'
import CreateNewTemplatePage from '@/clavia/templates/chat/CreateNewTemplatePage'
import TemplatesListScreen from '@/clavia/templates/list/TemplatesListScreen'
import { DeleteDialogHost } from '@/clavia/templates/list/DeleteDialog'
import PageShell from '@/clavia/templates/page/PageShell'
import UseTemplatePage from '@/clavia/templates/use/UseTemplatePage'

export default function TemplatesScreen() {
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
