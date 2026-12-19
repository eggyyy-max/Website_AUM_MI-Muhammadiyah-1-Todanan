import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { masuk, useSudahMasuk } from '../auth.js'

export default function Masuk() {
  const navigate = useNavigate()
  const lokasi = useLocation()
  const sudahMasuk = useSudahMasuk()
  const [isi, setIsi] = useState({ username: '', password: '' })
  const [pesan, setPesan] = useState('')
  const [kirim, setKirim] = useState(false)

  const tujuan = lokasi.state?.dari ?? '/kelola'
  if (sudahMasuk) return <Navigate to={tujuan} replace />

  const ubah = (e) => setIsi({ ...isi, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setKirim(true)
    setPesan('')
    try {
      await masuk(isi.username, isi.password)
      navigate(tujuan, { replace: true })
    } catch (err) {
      setPesan(err.status === 401 ? 'Nama pengguna atau kata sandi salah.'
        : err.status === 403 ? 'Akun ini tidak punya akses ke dashboard.'
        : 'Gagal masuk. Coba lagi nanti.')
      setKirim(false)
    }
  }

  return (
    <>
      <h1>Masuk</h1>
      <p>Khusus pengelola website.</p>
      {pesan && <p role="alert" className="galat">{pesan}</p>}
      <form onSubmit={submit} className="form">
        <label>Nama pengguna
          <input name="username" value={isi.username} onChange={ubah} autoComplete="username" required />
        </label>
        <label>Kata sandi
          <input name="password" type="password" value={isi.password} onChange={ubah}
            autoComplete="current-password" required />
        </label>
        <button type="submit" disabled={kirim}>{kirim ? 'Memeriksa...' : 'Masuk'}</button>
      </form>
    </>
  )
}
