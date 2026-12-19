import { Link } from 'react-router'

export default function Kartu({ to, gambar, judul, meta, teks }) {
  return (
    <article className="kartu">
      {gambar && <img src={gambar} alt="" />}
      <h3>{to ? <Link to={to}>{judul}</Link> : judul}</h3>
      {meta && <small>{meta}</small>}
      {teks && <p>{teks}</p>}
    </article>
  )
}