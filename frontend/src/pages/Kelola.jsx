import { useEffect, useState } from 'react'
import { authApi, keluar } from '../auth.js'
import { Link } from 'react-router'

export default function Kelola() {
  const [pesan, setPesan] = useState(null)
  const [galat, setGalat] = useState(false)

  useEffect(() => {
    let aktif = true
    authApi('/api/kelola/pesan/')
      .then((d) => aktif && setPesan(Array.isArray(d) ? d : d.results))
      .catch(() => aktif && setGalat(true))
    return () => { aktif = false }
  }, [])

  return (
    <>
      <h1>Dashboard</h1>
      <p>Selamat datang, pengelola.</p>
      {galat && <p role="alert" className="galat">Data tidak bisa dimuat.</p>}
      {pesan && (
        <p>Pesan masuk: <strong>{pesan.length}</strong> ({pesan.filter((x) => !x.dibaca).length} belum dibaca)</p>
      )}
      <p><Link to="/kelola/pesan">Pesan masuk</Link></p>
      <p><Link to="/kelola/berita">Kelola berita</Link></p>
      <button onClick={keluar}>Keluar</button>
    </>
  )
}
