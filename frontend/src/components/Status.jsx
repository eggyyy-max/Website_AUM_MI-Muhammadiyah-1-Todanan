export default function Status({ loading, error }) {
  if (loading) return <p>Memuat...</p>
  if (error) return <p role="alert">Data tidak bisa dimuat. Coba lagi nanti.</p>
  return null
}