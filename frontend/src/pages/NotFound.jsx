import { Link } from 'react-router'
import { useJudul } from '../useJudul.js'

export default function NotFound() {
  useJudul('Halaman tidak ditemukan')
  return (
    <>
      <h1>404 - Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke Beranda</Link>
    </>
  )
}