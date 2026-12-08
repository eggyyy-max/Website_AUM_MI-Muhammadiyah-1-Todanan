# Website MI Muhammadiyah 1 Todanan

Tugas 2 Pemrograman Web berbasis Framework (TIF1336): website AUM dengan Django REST Framework dan Vite + React.

> Website ini dibuat untuk tugas kuliah, bukan website resmi MI Muhammadiyah 1 Todanan.

## 1. Informasi Anggota

| Nama | NIM |
|---|---|
| Gladiza Fauzura Ristadanti | L200240037 |
| Adrian Ega Farrelio | L200240047 |

## 2. AUM yang Dipilih

| Parameter | Keterangan |
|---|---|
| Nama | MI Muhammadiyah 1 Todanan |
| Jenis | AUM pendidikan |
| Wilayah | Kecamatan Todanan, Kabupaten Blora, Jawa Tengah |
| Organisasi induk | PCM Todanan |

## 3. Sumber Data dan Perizinan

| Data | Sumber | Tanggal diambil | Pemberi izin / catatan |
|---|---|---|---|
| Profil | Dokumen resmi dari Kepala Sekolah (file DOC/PDF) | 5 Desember 2026 | Siti Zulaikah, S.Ag (Kepala Madrasah) |
| Sejarah | [ISI] | [ISI] | [ISI] |
| Visi dan misi | Dokumen resmi dari Kepala Sekolah (file DOC/PDF) | 5 Desember 2026 | Siti Zulaikah, S.Ag (Kepala Madrasah) |
| Pimpinan dan guru | [ISI] | [ISI] | [ISI] |
| Program | Dokumen resmi dari Kepala Sekolah (file DOC/PDF) | 5 Desember 2026 | Siti Zulaikah, S.Ag (Kepala Madrasah) |
| Berita | Dokumen resmi dari Kepala Sekolah (file DOC/PDF) | 7 Desember 2026 | Siti Zulaikah, S.Ag (Kepala Madrasah) |
| Agenda | [ISI] | [ISI] | [ISI] |
| Foto | Dokumen resmi dari Kepala Sekolah (file DOC/PDF) | 5 Desember 2026 | Siti Zulaikah, S.Ag (Kepala Madrasah) |

Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.

## 4. Profil Madrasah

| Parameter | Keterangan |
|---|---|
| Nama lengkap | MI Muhammadiyah 1 Todanan |
| Nama singkat | MI MUTO |
| Tagline | [ISI] |
| Tentang | [ISI] |
| Sejarah | [ISI] |
| Visi | RCTI WALI ( RELIGIUS, cerdas, terampil, INOVATIF, dan berwawasan lingkungan) |
| Misi | 1. Mewujudkan lembaga pendidikan YANG islami
2. MENCETAK GENERASI yang berprestasi
3. MENCETAK GENERASI YANG TERAMPIL DAN INOVATIF
4. Mewujudkan madrasah yang hijau, berbudaya, dan berwawasan lingkungan |
| Alamat | Jl.Raya Pule - Todanan, Todanan, Blora, Jawa Tengah, 58256 |
| Telepon resmi | - |
| Email resmi | [ISI] |
| Jam layanan | [ISI] |

## 5. Pimpinan Madrasah

| Nama | Jabatan | Periode |
|---|---|---|
| Siti Zulaikah, S.Ag. | Kepala Madrasah | 2024-Sekarang |

## 6. Layanan dan Program

| Program | Keterangan |
|---|---|
| [ISI] | [ISI] |

## 7. Berita, Agenda, dan Tautan

| Jenis | Judul | Waktu | Tempat / tautan |
|---|---|---|---|
| Berita | [ISI] | [ISI] | [ISI] |
| Agenda | [ISI] | [ISI] | [ISI] |
| Tautan | PP Muhammadiyah | | https://muhammadiyah.or.id |
| Tautan | PCM/PDM induk | | [ISI] |

## 8. Kontribusi Anggota

| Anggota | Pekerjaan |
|---|---|
| Adrian Ega Farrelio | [ISI] |
| [ISI anggota 2] | [ISI] |

## 9. Kode yang Dipakai Ulang dari Tugas 1

[ISI bagian dan link repo, atau "Tidak ada"]

## 10. Arsitektur

Rancangan; platform dan domain diisi setelah deploy.

```mermaid
flowchart LR
    B[Browser] --> FE["Frontend: Vite + React"]
    B -->|REST API| API["API: Django + DRF"]
    API --> DB[("PostgreSQL")]
    API --> S[("Object storage")]
```

## 11. Cara Menjalankan di Laptop

Prasyarat: Git, Python 3.12+, uv, dan Node.js LTS.

```bash
git clone https://github.com/eggyyy-max/Website_AUM_MI-Muhammadiyah-1-Todanan.git
cd Website_AUM_MI-Muhammadiyah-1-Todanan/backend
cp .env.example .env    # isi DEBUG=True
uv sync
uv run --env-file .env python manage.py migrate
uv run --env-file .env python manage.py createsuperuser
uv run --env-file .env python manage.py runserver
```

Terminal kedua, dari folder utama:

```bash
cd frontend
npm install
npm run dev
```

- Website: http://localhost:5173
- Admin: http://127.0.0.1:8000/admin/
- Dokumentasi API: http://127.0.0.1:8000/api/docs/
- Test: `uv run python manage.py test` (di folder `backend`)

Perintah data awal (`seed_data`) belum tersedia.

## 12. Cara Menjalankan dengan Docker

Belum tersedia.

## 13. Deployment Produksi

| Komponen | URL | Platform | Alasan |
|---|---|---|---|
| Frontend | [ISI] | [ISI] | [ISI] |
| API | [ISI] | [ISI] | [ISI] |
| Dokumentasi API | [ISI]/api/docs/ | | |
| Database | | [ISI] | [ISI] |
| Penyimpanan media | | [ISI] | [ISI] |

## 14. Domain

Registrar: [ISI]. Domain: [ISI].

| Tipe record | Nama | Nilai |
|---|---|---|
| [ISI] | [ISI] | [ISI] |

## 15. Environment Variables

| Variabel | Fungsi |
|---|---|
| SECRET_KEY | Kunci rahasia Django |
| DEBUG | Mode debug (False di produksi) |
| ALLOWED_HOSTS | Domain API yang diizinkan |
| CSRF_TRUSTED_ORIGINS | Origin tepercaya untuk login admin |
| CORS_ALLOWED_ORIGINS | Domain frontend yang diizinkan |
| DATABASE_URL | Koneksi PostgreSQL (kosong = SQLite) |
| VITE_API_URL | Alamat API untuk frontend |

Variabel object storage ditambahkan setelah layanannya dipilih.

## 16. Penyimpanan Token

Belum diterapkan. Tempat penyimpanan token, risikonya, dan perilaku saat kedaluwarsa akan ditulis setelah dashboard `/kelola` dibuat.

Akun demo staf dikirim terpisah ke dosen.

## 17. Teknologi

Python, Django, Django REST Framework, Simple JWT, drf-spectacular, uv, React, Vite, React Router, Git, dan GitHub.
