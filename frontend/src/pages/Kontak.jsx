import { useState } from 'react'
import { api, useApi } from '../api.js'
import Status from '../components/Status.jsx'
import { useJudul } from '../useJudul.js'

const AWAL = { nama: '', email: '', subjek: '', pesan: '' }

export default function Kontak() {
  const profil = useApi('/api/profil/')
  useJudul('Kontak', 'Alamat, email, dan formulir kontak MI Muhammadiyah 01 Todanan.')
  const [isi, setIsi] = useState(AWAL)
  const [galat, setGalat] = useState({})
  const [status, setStatus] = useState('') // '', 'kirim', 'sukses'

  const ubah = (e) => setIsi({ ...isi, [e.target.name]: e.target.value })

  const kirim = async (e) => {
    e.preventDefault()
    setStatus('kirim')
    setGalat({})
    try {
      await api('/api/pesan/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isi),
      })
      setIsi(AWAL)
      setStatus('sukses')
    } catch (err) {
      setStatus('')
      setGalat(err.status === 400 ? err.data
        : { umum: [err.status === 429 ? 'Terlalu banyak pesan. Coba lagi nanti.' : 'Pesan gagal dikirim.'] })
    }
  }

  const isian = (nama, label, area) => {
    const Tag = area ? 'textarea' : 'input'
    return (
      <label key={nama}>{label}
        <Tag name={nama} value={isi[nama]} onChange={ubah} required
          type={nama === 'email' ? 'email' : undefined} rows={area ? 5 : undefined} />
        {galat[nama]?.map((m) => <span key={m} className="galat">{m}</span>)}
      </label>
    )
  }

  const p = profil.data

  return (
    <>
      <h1>Kontak</h1>
      <Status {...profil} />
      {p && (
        <address>
          {p.alamat && <p>{p.alamat}</p>}
          {p.telepon && <p>Telepon: {p.telepon}</p>}
          {p.email && <p>Email: {p.email}</p>}
          {p.jam_layanan && <p>Jam layanan: {p.jam_layanan}</p>}
        </address>
      )}

      <h2>Kirim Pesan</h2>
      {status === 'sukses' && <p role="status">Pesan terkirim. Terima kasih.</p>}
      {galat.umum && <p role="alert" className="galat">{galat.umum[0]}</p>}
      <form onSubmit={kirim} className="form">
        {isian('nama', 'Nama')}
        {isian('email', 'Email')}
        {isian('subjek', 'Subjek')}
        {isian('pesan', 'Pesan (minimal 20 karakter)', true)}
        <button type="submit" disabled={status === 'kirim'}>
          {status === 'kirim' ? 'Mengirim...' : 'Kirim'}
        </button>
      </form>
    </>
  )
}