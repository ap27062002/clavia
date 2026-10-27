import { Route, Routes } from 'react-router-dom'
import TemplatesListScreen from '@/clavia/templates/TemplatesListScreen'
import TemplatePage from '@/clavia/templates/TemplatePage'

export default function TemplatesScreen() {
  return (
    <Routes>
      <Route index element={<TemplatesListScreen />} />
      <Route path=":templateId" element={<TemplatePage />} />
      <Route path=":templateId/use" element={<TemplatePage use />} />
    </Routes>
  )
}
