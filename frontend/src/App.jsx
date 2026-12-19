import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<h1>Beranda</h1>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}