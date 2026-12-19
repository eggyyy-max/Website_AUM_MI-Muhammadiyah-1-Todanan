import { useEffect, useState } from 'react'

const BASE = import.meta.env.VITE_API_URL

export async function api(path, options) {
  const res = await fetch(BASE + path, options)
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw Object.assign(new Error('Gagal memuat data'), { status: res.status, data })
  return data
}

export function useApi(path) {
  const [hasil, setHasil] = useState({})
  useEffect(() => {
    let aktif = true
    api(path)
      .then((data) => aktif && setHasil({ path, data }))
      .catch((error) => aktif && setHasil({ path, error }))
    return () => { aktif = false }
  }, [path])
  const selesai = hasil.path === path
  return { data: selesai ? hasil.data : undefined, error: selesai ? hasil.error : undefined, loading: !selesai }
}