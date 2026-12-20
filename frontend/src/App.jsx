import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Beranda from './pages/Beranda.jsx'
import Profil from './pages/Profil.jsx'
import Layanan from './pages/Layanan.jsx'
import LayananDetail from './pages/LayananDetail.jsx'
import Berita from './pages/Berita.jsx'
import BeritaDetail from './pages/BeritaDetail.jsx'
import Agenda from './pages/Agenda.jsx'
import Kontak from './pages/Kontak.jsx'
import Masuk from './pages/Masuk.jsx'
import Kelola from './pages/Kelola.jsx'
import KelolaBerita from './pages/KelolaBerita.jsx'
import KelolaBeritaForm from './pages/KelolaBeritaForm.jsx'
import KelolaPesan from './pages/KelolaPesan.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/layanan" element={<Layanan />} />
        <Route path="/layanan/:slug" element={<LayananDetail />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/berita/:slug" element={<BeritaDetail />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="/kelola" element={<RequireAuth><Kelola /></RequireAuth>} />
        <Route path="/kelola/berita" element={<RequireAuth><KelolaBerita /></RequireAuth>} />
        <Route path="/kelola/berita/baru" element={<RequireAuth><KelolaBeritaForm /></RequireAuth>} />
        <Route path="/kelola/berita/:id/ubah" element={<RequireAuth><KelolaBeritaForm /></RequireAuth>} />
        <Route path="/kelola/pesan" element={<RequireAuth><KelolaPesan /></RequireAuth>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}