import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'
import { useJudul } from '../useJudul.js'

const UKURAN = 6

export default function Berita() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const halaman = Number(params.get('page')) || 1
  const [input, setInput] = useState(q)
  const { data, loading, error } = useApi(
    `/api/berita/?page=${halaman}&search=${encodeURIComponent(q)}`,
  )
  useJudul('Berita', 'Berita dan kegiatan terbaru MI Muhammadiyah 01 Todanan.')
  const totalHalaman = data ? Math.ceil(data.count / UKURAN) : 1

  const cari = (e) => {
    e.preventDefault()
    setParams(input.trim() ? { q: input.trim() } : {})
  }
  const pindah = (h) => setParams(q ? { q, page: h } : { page: h })

  return (
    <>
      <h1>Berita</h1>
      <form onSubmit={cari} className="cari">
        <input value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Cari berita..." aria-label="Cari berita" />
        <button type="submit">Cari</button>
      </form>
      <Status loading={loading} error={error} />
      {data?.results.length === 0 && <p>Tidak ada berita yang cocok.</p>}
      <div className="grid">
        {data?.results.map((b) => (
          <Kartu key={b.id} to={`/berita/${b.slug}`} gambar={b.sampul} judul={b.judul}
            meta={tanggal(b.tanggal_terbit)} teks={b.ringkasan} />
        ))}
      </div>
      {totalHalaman > 1 && (
        <nav className="halaman" aria-label="Halaman">
          <button disabled={!data.previous} onClick={() => pindah(halaman - 1)}>Sebelumnya</button>
          <span>Halaman {halaman} dari {totalHalaman}</span>
          <button disabled={!data.next} onClick={() => pindah(halaman + 1)}>Berikutnya</button>
        </nav>
      )}
    </>
  )
}