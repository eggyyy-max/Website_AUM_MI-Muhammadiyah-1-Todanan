import { useSyncExternalStore } from 'react'
import { api } from './api.js'

const KUNCI = 'token'
const JSON_HEADER = { 'Content-Type': 'application/json' }

const baca = () => {
  try { return JSON.parse(sessionStorage.getItem(KUNCI)) } catch { return null }
}

function simpan(token) {
  if (token) sessionStorage.setItem(KUNCI, JSON.stringify(token))
  else sessionStorage.removeItem(KUNCI)
  window.dispatchEvent(new Event('auth-change'))
}

// true jika ada token tersimpan; komponen ikut dirender ulang saat masuk/keluar
export function useSudahMasuk() {
  return useSyncExternalStore(
    (ubah) => {
      window.addEventListener('auth-change', ubah)
      return () => window.removeEventListener('auth-change', ubah)
    },
    () => Boolean(sessionStorage.getItem(KUNCI)),
  )
}

export function keluar() {
  simpan(null)
}

// Panggil API yang butuh login. Jika token kedaluwarsa (401), diperbarui sekali lalu diulang.
export async function authApi(path, options = {}) {
  const panggil = (token) =>
    api(path, { ...options, headers: { ...options.headers, Authorization: `Bearer ${token.access}` } })

  let token = baca()
  if (!token) throw Object.assign(new Error('Belum masuk'), { status: 401 })
  try {
    return await panggil(token)
  } catch (err) {
    if (err.status !== 401) throw err
  }

  try {
    const baru = await api('/api/auth/token/refresh/', {
      method: 'POST', headers: JSON_HEADER, body: JSON.stringify({ refresh: token.refresh }),
    })
    token = { ...token, access: baru.access }
  } catch {
    simpan(null) // sesi habis, pengguna diarahkan ke /masuk
    throw Object.assign(new Error('Sesi habis'), { status: 401 })
  }
  simpan(token)
  return panggil(token)
}

// Masuk dan pastikan akunnya staf. Error: status 401 (salah) atau 403 (bukan staf).
// Token baru disimpan setelah lolos pemeriksaan, supaya halaman tidak sempat berpindah.
export async function masuk(username, password) {
  const token = await api('/api/auth/token/', {
    method: 'POST', headers: JSON_HEADER, body: JSON.stringify({ username, password }),
  })
  await api('/api/kelola/pesan/', { headers: { Authorization: `Bearer ${token.access}` } })
  simpan({ access: token.access, refresh: token.refresh })
}
