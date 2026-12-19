import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Beranda from './pages/Beranda.jsx'
import Profil from './pages/Profil.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}