import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { useApi } from '../api.js'

const menu = [['/', 'Beranda'], ['/profil', 'Profil'], ['/layanan', 'Program'],
  ['/berita', 'Berita'], ['/agenda', 'Agenda'], ['/kontak', 'Kontak']]

export default function Layout() {
  const [buka, setBuka] = useState(false)
  const { data: tautan } = useApi('/api/tautan/')
  return (
    <>
      <header>
        <strong><img src="/muhammadiyah.svg" alt="Logo Muhammadiyah" /> MI MUTO</strong>
        <button onClick={() => setBuka(!buka)} aria-expanded={buka}>Menu</button>
        <nav className={buka ? 'buka' : ''}>
          {menu.map(([to, teks]) => (
            <NavLink key={to} to={to} onClick={() => setBuka(false)}>{teks}</NavLink>
          ))}
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>
        <p>MI Muhammadiyah 1 Todanan<br />Jl. Raya Pule - Todanan, Blora</p>
        <p>{tautan?.map((t) => <a key={t.id} href={t.url}>{t.nama} </a>)}</p>
        <p>Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework,
          bukan website resmi MI Muhammadiyah 1 Todanan.</p>
        <p>Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis,
          via Wikimedia Commons, lisensi CC BY-SA 4.0</p>
      </footer>
    </>
  )
}