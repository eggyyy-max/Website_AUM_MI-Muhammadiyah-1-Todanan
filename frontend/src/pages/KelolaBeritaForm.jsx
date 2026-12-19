import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { authApi } from '../auth.js'

const sekarang = () => {
  const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  return d.toISOString().slice(0, 16)
}
const KOSONG = { judul: '', ringkasan: '', isi: '', tanggal_terbit: sekarang(), status: 'draf' }

export default function KelolaBeritaForm() {
  const { id } = useParams() // ada = ubah, tidak ada = baru
  const navigate = useNavigate()
  const [isi, setIsi] = useState(KOSONG)
  const [sampulLama, setSampulLama] = useState(null)
  const [berkas, setBerkas] = useState(null)
  const [galat, setGalat] = useState({})
  const [memuat, setMemuat] = useState(Boolean(id))
  const [kirim, setKirim] = useState(false)

  useEffect(() => {
    if (!id) return
    let aktif = true
    authApi(`/api/kelola/berita/${id}/`)
      .then((b) => {
        if (!aktif) return
        // server mengirim waktu WIB, jadi 16 karakter pertama cocok untuk input datetime-local
        setIsi({ judul: b.judul, ringkasan: b.ringkasan, isi: b.isi,
          tanggal_terbit: b.tanggal_terbit.slice(0, 16), status: b.status })
        setSampulLama(b.sampul)
        setMemuat(false)
      })
      .catch(() => aktif && setGalat({ umum: ['Berita tidak ditemukan.'] }))
    return () => { aktif = false }
  }, [id])

  const ubah = (e) => setIsi({ ...isi, [e.target.name]: e.target.value })

  const simpan = async (e) => {
    e.preventDefault()
    setKirim(true)
    setGalat({})
    const data = new FormData()
    Object.entries(isi).forEach(([k, v]) => data.append(k, v))
    if (berkas) data.append('sampul', berkas)
    try {
      await authApi(id ? `/api/kelola/berita/${id}/` : '/api/kelola/berita/', {
        method: id ? 'PATCH' : 'POST',
        body: data, // jangan atur Content-Type, browser yang mengisinya
      })
      navigate('/kelola/berita')
    } catch (err) {
      setGalat(err.status === 400 && err.data ? err.data : { umum: ['Berita gagal disimpan.'] })
      setKirim(false)
    }
  }

  const kolom = (nama, label, atribut, Tag = 'input') => (
    <label key={nama}>{label}
      <Tag name={nama} value={isi[nama]} onChange={ubah} {...atribut} />
      {galat[nama]?.map((m) => <span key={m} className="galat">{m}</span>)}
    </label>
  )

  if (memuat && !galat.umum) return <p>Memuat...</p>
  return (
    <>
      <h1>{id ? 'Ubah Berita' : 'Tambah Berita'}</h1>
      <p><Link to="/kelola/berita">Kembali ke daftar</Link></p>
      {galat.umum && <p role="alert" className="galat">{galat.umum[0]}</p>}
      <form onSubmit={simpan} className="form">
        {kolom('judul', 'Judul', { required: true, maxLength: 200 })}
        {kolom('ringkasan', 'Ringkasan (maksimal 300 karakter)', { maxLength: 300, rows: 3 }, 'textarea')}
        {kolom('isi', 'Isi berita', { required: true, rows: 10 }, 'textarea')}
        {kolom('tanggal_terbit', 'Tanggal terbit', { type: 'datetime-local', required: true })}
        <label>Status
          <select name="status" value={isi.status} onChange={ubah}>
            <option value="draf">Draf (belum tampil)</option>
            <option value="terbit">Terbit</option>
          </select>
        </label>
        <label>Gambar sampul
          {sampulLama && !berkas && <img src={sampulLama} alt="Sampul saat ini" width="200" />}
          <input type="file" accept="image/*" onChange={(e) => setBerkas(e.target.files[0] ?? null)} />
          {galat.sampul?.map((m) => <span key={m} className="galat">{m}</span>)}
        </label>
        <button type="submit" disabled={kirim}>{kirim ? 'Menyimpan...' : 'Simpan'}</button>
      </form>
    </>
  )
}
