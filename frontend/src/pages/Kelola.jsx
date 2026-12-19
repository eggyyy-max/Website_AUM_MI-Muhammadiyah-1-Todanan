import { useEffect, useState } from 'react'
import { authApi, keluar } from '../auth.js'
import { Link } from 'react-router'

export default function Kelola() {
  const [jumlah, setJumlah] = useState(null)
  const [galat, setGalat] = useState(false)

  useEffect(() => {
    let aktif = true
    authApi('/api/kelola/pesan/')
      .then((d) => aktif && setJumlah(Array.isArray(d) ? d.length : d.count))
      .catch(() => aktif && setGalat(true))
    return () => { aktif = false }
  }, [])

  return (
    <>
      <h1>Dashboard</h1>
      <p>Selamat datang, pengelola.</p>
      {galat && <p role="alert" className="galat">Data tidak bisa dimuat.</p>}
      {jumlah !== null && <p>Pesan masuk: <strong>{jumlah}</strong></p>}
      <p><Link to="/kelola/berita">Kelola berita</Link></p>
      <button onClick={keluar}>Keluar</button>
    </>
  )
}
