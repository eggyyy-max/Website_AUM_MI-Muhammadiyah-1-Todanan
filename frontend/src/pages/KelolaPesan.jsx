import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { authApi } from '../auth.js'

const waktu = (iso) =>
  new Date(iso).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Jakarta' })

export default function KelolaPesan() {
  const [daftar, setDaftar] = useState(null)
  const [galat, setGalat] = useState('')
  const [hanyaBaru, setHanyaBaru] = useState(false)

  useEffect(() => {
    let aktif = true
    authApi('/api/kelola/pesan/')
      .then((d) => aktif && setDaftar(Array.isArray(d) ? d : d.results))
      .catch(() => aktif && setGalat('Data tidak bisa dimuat.'))
    return () => { aktif = false }
  }, [])

  const ubahStatus = async (p) => {
    setGalat('')
    try {
      const baru = await authApi(`/api/kelola/pesan/${p.id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dibaca: !p.dibaca }),
      })
      setDaftar((d) => d.map((x) => (x.id === p.id ? baru : x)))
    } catch {
      setGalat('Status pesan gagal diubah.')
    }
  }

  const tampil = daftar?.filter((p) => !hanyaBaru || !p.dibaca)
  const belumDibaca = daftar?.filter((p) => !p.dibaca).length

  return (
    <>
      <h1>Pesan Masuk</h1>
      <p><Link to="/kelola">Kembali ke dashboard</Link></p>
      {galat && <p role="alert" className="galat">{galat}</p>}
      {daftar === null && !galat && <p>Memuat...</p>}
      {daftar && (
        <>
          <p>
            {daftar.length} pesan, {belumDibaca} belum dibaca.{' '}
            <label>
              <input type="checkbox" checked={hanyaBaru} onChange={(e) => setHanyaBaru(e.target.checked)} />
              {' '}Hanya yang belum dibaca
            </label>
          </p>
          {tampil.length === 0 && <p>Tidak ada pesan.</p>}
          {tampil.map((p) => (
            <article key={p.id} className={p.dibaca ? 'pesan' : 'pesan baru'}>
              <h3>{p.subjek}</h3>
              <small>
                {p.nama} (<a href={`mailto:${p.email}`}>{p.email}</a>) - {waktu(p.waktu_kirim)}
                {' - '}<strong>{p.dibaca ? 'Sudah dibaca' : 'Belum dibaca'}</strong>
              </small>
              <p>{p.pesan}</p>
              <button onClick={() => ubahStatus(p)}>
                {p.dibaca ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}
              </button>
            </article>
          ))}
        </>
      )}
    </>
  )
}
