import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { useApi } from '../api.js'

const menu = [
  ['/', 'Beranda'],
  ['/profil', 'Profil'],
  ['/layanan', 'Program'],
  ['/berita', 'Berita'],
  ['/agenda', 'Agenda'],
  ['/kontak', 'Kontak']
]

export default function Layout() {
  const [buka, setBuka] = useState(false)
  const { data: tautan } = useApi('/api/tautan/')

  return (
    <>
      <header>
        <strong>
          <img src="/muhammadiyah.svg" alt="Logo Muhammadiyah" />
          MI MUHAMMADIYAH 01 TODANAN
        </strong>

        <button
          onClick={() => setBuka(!buka)}
          aria-expanded={buka}
          aria-label="Buka menu navigasi"
        >
          ☰ Menu
        </button>

        <nav className={buka ? 'buka' : ''}>
          {menu.map(([to, teks]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setBuka(false)}
            >
              {teks}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <h2 style={{ color: 'white' }}>
          MI Muhammadiyah 01 Todanan
        </h2>

        <p>
          Jl. Raya Pule - Todanan, Blora
        </p>

        <p>
          Madrasah yang religius, cerdas, terampil,
          inovatif, dan berwawasan lingkungan.
        </p>

        <p>
          {tautan?.map((t) => (
            <a
              key={t.id}
              href={t.url}
              target="_blank"
              rel="noreferrer"
            >
              {t.nama}{' '}
            </a>
          ))}
        </p>

        <hr style={{ borderColor: '#49698D' }} />

        <p>
          © {new Date().getFullYear()} MI Muhammadiyah 01 Todanan.
          All Rights Reserved.
        </p>

        <p>
          Website ini dibuat untuk tugas kuliah
          Pemrograman Web berbasis Framework.
        </p>
      </footer>
    </>
  )
}
