import { Link, useParams } from 'react-router'
import { useApi } from '../api.js'
import Status from '../components/Status.jsx'
import { useJudul } from '../useJudul.js'
import NotFound from './NotFound.jsx'

export default function LayananDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(`/api/layanan/${slug}/`)
  useJudul(data?.nama ?? 'Program', data?.ringkasan)

  if (error?.status === 404) return <NotFound />
  if (loading || error) return <Status loading={loading} error={error} />

  return (
    <>
      <h1>{data.nama}</h1>
      {data.gambar && <img src={data.gambar} alt={data.nama} />}
      <p>{data.deskripsi}</p>
      <Link to="/layanan">Kembali ke program</Link>
    </>
  )
}