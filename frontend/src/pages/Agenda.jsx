import { useApi } from '../api.js'
import Kartu from '../components/Kartu.jsx'
import Status from '../components/Status.jsx'
import { tanggal } from '../utils.js'
import { useJudul } from '../useJudul.js'

function Daftar({ judul, path, kosong }) {
  const { data, loading, error } = useApi(path)
  return (
    <section>
      <h2>{judul}</h2>
      <Status loading={loading} error={error} />
      {data?.length === 0 && <p>{kosong}</p>}
      <div className="grid">
        {data?.map((a) => (
          <Kartu key={a.id} judul={a.nama} meta={`${tanggal(a.waktu_mulai)} - ${a.tempat}`} teks={a.keterangan} />
        ))}
      </div>
    </section>
  )
}

export default function Agenda() {
  useJudul('Agenda', 'Agenda kegiatan MI Muhammadiyah 01 Todanan.')
  return (
    <>
      <h1>Agenda</h1>
      <Daftar judul="Akan Datang" path="/api/agenda/?waktu=akan-datang" kosong="Belum ada agenda mendatang." />
      <Daftar judul="Sudah Terlaksana" path="/api/agenda/?waktu=selesai" kosong="Belum ada agenda yang terlaksana." />
    </>
  )
}