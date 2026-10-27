import { Route, Routes } from 'react-router-dom'
import TemplatesListScreen from '@/clavia/templates/TemplatesListScreen'
import TemplateKeepPage from '@/clavia/templates/TemplateKeepPage'
import TemplateUsePage from '@/clavia/templates/TemplateUsePage'

export default function TemplatesScreen() {
  return (
    <Routes>
      <Route index element={<TemplatesListScreen />} />
      <Route path=":templateId" element={<TemplateKeepPage />} />
      <Route path=":templateId/use" element={<TemplateUsePage />} />
    </Routes>
  )
}
