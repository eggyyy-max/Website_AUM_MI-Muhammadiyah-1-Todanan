
import { Link } from 'react-router'
import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'

// Ikon garis sederhana untuk kartu angka (urutan: siswa, guru, tahun berdiri)
const IKON = [
  <>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </>,
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
    <path d="M15 5h7v9h-4" />
  </>,
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>,
]

function Ikon({ nama }) {
  return (
    <svg className="angka-ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {IKON[nama % IKON.length]}
    </svg>
  )
}

export default function Beranda() {
  const profil = useApi('/api/profil/')
  const layanan = useApi('/api/layanan/')
  const berita = useApi('/api/berita/')
  const agenda = useApi('/api/agenda/?waktu=akan-datang')

  if (profil.loading || profil.error) {
    return <Status {...profil} />
  }

  const p = profil.data

  const angka = [1, 2, 3]
    .map((i) => [
      p[`angka${i}_label`],
      p[`angka${i}_nilai`]
    ])
    .filter(([label]) => label)

  return (
    <>
      <section
        className={p.hero ? 'hero-penuh ada-foto' : 'hero-penuh'}
        style={p.hero ? { '--foto': `url("${p.hero}")` } : undefined}
      >
        <div className="hero-isi">
          <div className="hero-kartu">
            <h1>Selamat Datang di {p.nama}</h1>

            <p>
              {p.tagline ||
                'Membangun generasi Islami yang cerdas, terampil, inovatif, dan berkemajuan.'}
            </p>

            <p className="hero-visi">{p.visi}</p>

            <div className="hero-tombol">
              <Link to="/profil" className="tombol tombol-putih">Profil Madrasah →</Link>
              <Link to="/berita" className="tombol tombol-garis">Lihat Berita</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="angka">
        {angka.map(([label, nilai], i) => (
          <div key={label}>
            <strong>{nilai}</strong>
            <span>{label}</span>
            <Ikon nama={i} />
          </div>
        ))}
      </section>

      <section>
        <h2>Program Unggulan Madrasah</h2>

        <Status {...layanan} />

        <div className="grid">
          {layanan.data?.slice(0, 3).map((l) => (
            <Kartu
              key={l.id}
              to={`/layanan/${l.slug}`}
              gambar={l.gambar}
              judul={l.nama}
              teks={l.ringkasan}
            />
          ))}
        </div>

        <p>
          <Link to="/layanan">Lihat Semua Program →</Link>
        </p>
      </section>

      <section>
        <h2>Berita Terbaru</h2>

        <Status {...berita} />

        <div className="grid">
          {berita.data?.results?.slice(0, 3).map((b) => (
            <Kartu
              key={b.id}
              to={`/berita/${b.slug}`}
              gambar={b.sampul}
              judul={b.judul}
              meta={tanggal(b.tanggal_terbit)}
              teks={b.ringkasan}
            />
          ))}
        </div>

        <p>
          <Link to="/berita">Lihat Semua Berita →</Link>
        </p>
      </section>

      <section>
        <h2>Agenda Kegiatan</h2>

        <Status {...agenda} />

        {agenda.data?.length === 0 && (
          <p>Belum ada agenda mendatang.</p>
        )}

        <div className="grid">
          {agenda.data?.slice(0, 3).map((a) => (
            <Kartu
              key={a.id}
              judul={a.nama}
              meta={`${tanggal(a.waktu_mulai)} - ${a.tempat}`}
              teks={a.keterangan}
            />
          ))}
        </div>

        <p>
          <Link to="/agenda">Lihat Semua Agenda →</Link>
        </p>
      </section>
    </>
  )
}
