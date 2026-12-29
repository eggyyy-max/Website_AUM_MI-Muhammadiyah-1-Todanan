
import { Link } from 'react-router'
import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'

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
        className={p.hero ? 'hero hero-foto' : 'hero'}
        style={
          p.hero
            ? {
                backgroundImage: `linear-gradient(120deg, rgba(18,59,112,.85), rgba(36,116,198,.5)), url("${p.hero}")`,
              }
            : undefined
        }
      >

        <h1>Selamat Datang di {p.nama}</h1>

        <p>
          {p.tagline ||
            'Membangun generasi Islami yang cerdas, terampil, inovatif, dan berkemajuan.'}
        </p>

        <p>
          <strong>{p.visi}</strong>
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '20px'
        }}>
          <Link
            to="/profil"
            style={{
              background: 'white',
              color: '#123B70',
              padding: '11px 22px',
              borderRadius: '8px',
              fontWeight: 700
            }}
          >
            Profil Madrasah →
          </Link>

          <Link
            to="/berita"
            style={{
              color: 'white',
              border: '1px solid white',
              padding: '10px 22px',
              borderRadius: '8px',
              fontWeight: 600
            }}
          >
            Lihat Berita
          </Link>
        </div>
      </section>

      <section className="angka">
        {angka.map(([label, nilai]) => (
          <div key={label}>
            <strong>{nilai}</strong>
            <span>{label}</span>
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
