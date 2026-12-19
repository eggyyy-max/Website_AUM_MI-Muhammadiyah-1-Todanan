import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'

export default function Layanan() {
  const { data, loading, error } = useApi('/api/layanan/')
  return (
    <>
      <h1>Program</h1>
      <Status loading={loading} error={error} />
      <div className="grid">
        {data?.map((l) => (
          <Kartu key={l.id} to={`/layanan/${l.slug}`} gambar={l.gambar} judul={l.nama} teks={l.ringkasan} />
        ))}
      </div>
    </>
  )
}