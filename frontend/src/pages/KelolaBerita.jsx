import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { authApi } from '../auth.js'
import { tanggal } from '../utils.js'

export default function KelolaBerita() {
  const [daftar, setDaftar] = useState(null)
  const [galat, setGalat] = useState('')

  useEffect(() => {
    let aktif = true
    authApi('/api/kelola/berita/')
      .then((d) => aktif && setDaftar(d))
      .catch(() => aktif && setGalat('Data tidak bisa dimuat.'))
    return () => { aktif = false }
  }, [])

  const hapus = async (b) => {
    if (!window.confirm(`Hapus berita "${b.judul}"?`)) return
    try {
      await authApi(`/api/kelola/berita/${b.id}/`, { method: 'DELETE' })
      setDaftar((d) => d.filter((x) => x.id !== b.id))
    } catch {
      setGalat('Berita gagal dihapus.')
    }
  }

  return (
    <>
      <h1>Kelola Berita</h1>
      <p>
        <Link to="/kelola/berita/baru">Tambah berita</Link> | <Link to="/kelola">Kembali ke dashboard</Link>
      </p>
      {galat && <p role="alert" className="galat">{galat}</p>}
      {daftar === null && !galat && <p>Memuat...</p>}
      {daftar?.length === 0 && <p>Belum ada berita.</p>}
      {daftar?.length > 0 && (
        <div className="gulir">
          <table className="tabel">
            <thead>
              <tr><th>Judul</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              {daftar.map((b) => (
                <tr key={b.id}>
                  <td>{b.judul}</td>
                  <td>{b.status === 'terbit' ? 'Terbit' : 'Draf'}</td>
                  <td>{tanggal(b.tanggal_terbit)}</td>
                  <td>
                    <Link to={`/kelola/berita/${b.id}/ubah`}>Ubah</Link>{' '}
                    <button onClick={() => hapus(b)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
