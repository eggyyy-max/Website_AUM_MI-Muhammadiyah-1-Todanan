import { Link, useParams } from 'react-router'
import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'
import { useJudul } from '../useJudul.js'
import NotFound from './NotFound.jsx'

export default function BeritaDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(`/api/berita/${slug}/`)
  const lain = useApi('/api/berita/')
  useJudul(data?.judul ?? 'Berita', data?.ringkasan)

  if (error?.status === 404) return <NotFound />
  if (loading || error) return <Status loading={loading} error={error} />

  const lainnya = lain.data?.results.filter((b) => b.slug !== slug).slice(0, 3)

  return (
    <>
      <h1>{data.judul}</h1>
      <small>{tanggal(data.tanggal_terbit)}</small>
      {data.sampul && <img src={data.sampul} alt={data.judul} />}
      {data.isi.split('\n').filter(Boolean).map((par, i) => <p key={i}>{par}</p>)}
      <p><Link to="/berita">Kembali ke berita</Link></p>

      {lainnya?.length > 0 && (
        <>
          <h2>Berita Lainnya</h2>
          <div className="grid">
            {lainnya.map((b) => (
              <Kartu key={b.id} to={`/berita/${b.slug}`} judul={b.judul} meta={tanggal(b.tanggal_terbit)} />
            ))}
          </div>
        </>
      )}
    </>
  )
}