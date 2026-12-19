import { Route, Routes } from 'react-router'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Beranda</h1>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}