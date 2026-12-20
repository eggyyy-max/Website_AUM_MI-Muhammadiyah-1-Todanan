import { useApi } from '../api.js'
import Status from '../components/Status.jsx'
import { useJudul } from '../useJudul.js'

export default function Profil() {
  const profil = useApi('/api/profil/')
  const pengurus = useApi('/api/pengurus/')
  useJudul('Profil', 'Profil, visi, misi, serta pimpinan dan guru MI Muhammadiyah 01 Todanan.')

  if (profil.loading || profil.error) return <Status {...profil} />
  const p = profil.data

  return (
    <>
      <h1>Profil {p.nama_singkat}</h1>
      {p.tentang && <><h2>Tentang</h2><p>{p.tentang}</p></>}
      {p.sejarah && <><h2>Sejarah</h2><p>{p.sejarah}</p></>}

      <h2>Visi</h2>
      <p>{p.visi}</p>

      <h2>Misi</h2>
      <ol>
        {p.misi.split('\n').filter(Boolean).map((m) => <li key={m}>{m}</li>)}
      </ol>

      <h2>Pimpinan dan Guru</h2>
      <Status {...pengurus} />
      <div className="grid">
        {pengurus.data?.map((x) => (
          <article key={x.id} className="kartu">
            {x.foto && <img src={x.foto} alt={x.nama} />}
            <h3>{x.nama}</h3>
            <p>{x.jabatan}{x.periode && ` (${x.periode})`}</p>
          </article>
        ))}
      </div>
    </>
  )
}