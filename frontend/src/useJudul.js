import { useEffect } from 'react'

const NAMA = 'MI Muhammadiyah 01 Todanan'

export function useJudul(judul, deskripsi) {
  useEffect(() => {
    document.title = judul ? `${judul} | ${NAMA}` : NAMA

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    if (deskripsi) meta.content = deskripsi
  }, [judul, deskripsi])
}