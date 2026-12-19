import { Navigate, useLocation } from 'react-router'
import { useSudahMasuk } from '../auth.js'

export default function RequireAuth({ children }) {
  const sudahMasuk = useSudahMasuk()
  const lokasi = useLocation()
  if (!sudahMasuk) return <Navigate to="/masuk" replace state={{ dari: lokasi.pathname }} />
  return children
}
