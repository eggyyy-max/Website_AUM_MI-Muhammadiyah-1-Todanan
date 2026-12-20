import { Link } from 'react-router'
import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'
import { useJudul } from '../useJudul.js'

export default function Beranda() {
  const profil = useApi('/api/profil/')
  const layanan = useApi('/api/layanan/')
  const berita = useApi('/api/berita/')
  const agenda = useApi('/api/agenda/?waktu=akan-datang')
  useJudul('Beranda', 'Beranda website MI Muhammadiyah 01 Todanan: visi, program, berita terbaru, dan agenda.')

  if (profil.loading || profil.error) return <Status {...profil} />
  const p = profil.data
  const angka = [1, 2, 3].map((i) => [p[`angka${i}_label`], p[`angka${i}_nilai`]]).filter(([l]) => l)

  return (
    <>
      <section className="hero">
        {p.hero && <img src={p.hero} alt="" />}
        <h1>{p.nama}</h1>
        {p.tagline && <p>{p.tagline}</p>}
        <p><strong>{p.visi}</strong></p>
      </section>

      <section className="angka">
        {angka.map(([label, nilai]) => (
          <div key={label}><strong>{nilai}</strong><span>{label}</span></div>
        ))}
      </section>

      <h2>Program</h2>
      <Status {...layanan} />
      <div className="grid">
        {layanan.data?.slice(0, 3).map((l) => (
          <Kartu key={l.id} to={`/layanan/${l.slug}`} gambar={l.gambar} judul={l.nama} teks={l.ringkasan} />
        ))}
      </div>
      <p><Link to="/layanan">Semua program</Link></p>

      <h2>Berita Terbaru</h2>
      <Status {...berita} />
      <div className="grid">
        {berita.data?.results.slice(0, 3).map((b) => (
          <Kartu key={b.id} to={`/berita/${b.slug}`} gambar={b.sampul} judul={b.judul}
            meta={tanggal(b.tanggal_terbit)} teks={b.ringkasan} />
        ))}
      </div>
      <p><Link to="/berita">Semua berita</Link></p>

      <h2>Agenda Mendatang</h2>
      <Status {...agenda} />
      {agenda.data?.length === 0 && <p>Belum ada agenda mendatang.</p>}
      <div className="grid">
        {agenda.data?.slice(0, 3).map((a) => (
          <Kartu key={a.id} judul={a.nama} meta={`${tanggal(a.waktu_mulai)} - ${a.tempat}`} teks={a.keterangan} />
        ))}
      </div>
      <p><Link to="/agenda">Semua agenda</Link></p>
    </>
  )
}