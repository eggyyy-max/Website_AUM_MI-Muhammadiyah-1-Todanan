from datetime import datetime
from zoneinfo import ZoneInfo

from django.core.management.base import BaseCommand

from website.models import Agenda, Berita, Layanan, Pengurus, Profil, Tautan

WIB = ZoneInfo("Asia/Jakarta")


def waktu(tahun, bulan, hari, jam=8):
    return datetime(tahun, bulan, hari, jam, 0, tzinfo=WIB)


PROFIL = dict(
    nama="MI Muhammadiyah 01 Todanan",
    nama_singkat="MI MUTO",
    jenis="AUM pendidikan",
    visi="RCTI WALI: Religius, Cerdas, Terampil, Inovatif, dan Berwawasan Lingkungan",
    misi="\n".join([
        "Mewujudkan lembaga pendidikan yang Islami.",
        "Mencetak generasi yang berprestasi.",
        "Mencetak generasi yang terampil dan inovatif.",
        "Mewujudkan madrasah yang hijau, berbudaya, dan berwawasan lingkungan.",
    ]),
    alamat="Jl. Raya Pule-Todanan, Blora",
    email="mimtdn@yahoo.com",
    angka1_label="Jumlah siswa", angka1_nilai="277",
    angka2_label="Jumlah guru", angka2_nilai="14",
    angka3_label="Tahun berdiri", angka3_nilai="1967",
)
# tagline, tentang, sejarah, telepon, jam_layanan, hero: menyusul

PENGURUS = [
    ("Siti Zulaikah, S.Ag.", "Kepala Madrasah"),
    ("Sri Hidayati, S.Pd.", "Sekretaris program"),
    ("Siti Rodhiyah, S.Pd.I.", "Bendahara program"),
    ("Siti Muntiah, S.Pd.", "Koordinator Agama"),
    ("Pasdi, S.Pd.", "Koordinator Olahraga"),
    ("Amik Khoriah, S.Pd.", "Koordinator Kesenian"),
    ("Tutik Indraswati, S.Pd.", "Koordinator Kepanduan"),
]

PROGRAM = [
    ("Hizbul Wathan", "Mengembangkan kedisiplinan, kemandirian, kepemimpinan, dan kerja sama."),
    ("Bola Voli", "Mengembangkan kemampuan olahraga, kerja sama tim, dan sportivitas."),
    ("Sepak Bola", "Melatih keterampilan bermain sepak bola, kebugaran, dan kekompakan."),
    ("Tapak Suci", "Membentuk keterampilan bela diri, kedisiplinan, dan keberanian."),
    ("Drum Band", "Mengembangkan musikalitas, kreativitas, dan kekompakan."),
    ("Seni Tari", "Mengembangkan kreativitas dan apresiasi seni budaya."),
    ("Desain", "Mengembangkan kreativitas dan keterampilan desain."),
    ("Baca Tulis Al-Qur'an", "Meningkatkan kemampuan membaca dan menulis Al-Qur'an."),
    ("Tartil", "Melatih kemampuan membaca Al-Qur'an dengan baik dan benar."),
    ("Matematika dan IPAS", "Mengembangkan kemampuan berpikir logis, kritis, dan pemecahan masalah."),
]

# (judul, tanggal, ringkasan). Isi lengkap menyusul; sementara isi = ringkasan.
BERITA = [
    ("MATAMUDA sebagai Bentuk Penyambutan dan Pengenalan Murid Baru", (2026, 7, 13),
     "Kegiatan Masa Ta'aruf Murid Madrasah untuk mengenalkan lingkungan, pertemanan, dan program pembelajaran kepada murid baru."),
    ("Sosialisasi Program Kerja Tahun Ajaran 2026/2027", (2026, 7, 17),
     "Sosialisasi program madrasah kepada wali murid, guru, dan komite sebagai upaya membangun sinergi pendidikan."),
    ("Seminar Parenting: Peran Orang Tua dan Guru dalam Membentuk Karakter Anak di Era Digital", (2026, 7, 17),
     "Seminar bersama Dr. Sutarmi, MN. mengenai pentingnya keteladanan orang tua dan guru dalam membentuk karakter anak."),
    ("Kemah Ceria Pandu Athfal Kwarcab Hizbul Wathan Todanan", (2026, 8, 14),
     "Kegiatan kemah untuk melatih kemandirian, kerja sama, kedisiplinan, dan pengalaman peserta didik."),
    ("Raih Juara 3 IPAS OMI Tingkat Kabupaten Blora, Siswa MI MUTO Melaju ke Tingkat Provinsi", (2026, 9, 9),
     "Alzena Shaynala Gerarda Luthfi berhasil meraih peringkat ketiga cabang Matematika Terintegrasi dan berhak mewakili Kabupaten Blora di tingkat provinsi."),
    ("Dua Siswa MI MUTO Lolos ke Tingkat Provinsi Lomba OSMJT V", (2026, 9, 23),
     "Dua peserta berhasil lolos seleksi wilayah Blora dan berhak mengikuti seleksi tingkat provinsi."),
]

AGENDA = [
    ("MATAMUDA", (2026, 7, 13), "MI MUTO", "13-16 Juli 2026"),
    ("Sosialisasi Program Kerja", (2026, 7, 17), "Gedung PCM Todanan", ""),
    ("Seminar Parenting", (2026, 7, 17), "Gedung PCM Todanan", ""),
    ("Kemah Ceria Pandu Athfal", (2026, 8, 14), "SMK Muhammadiyah Todanan", "14-16 Agustus 2026"),
    ("Seleksi OMI Kabupaten", (2026, 9, 9), "MTsN Blora", ""),
    ("Babak Penyisihan OSMJT V", (2026, 9, 10), "Wilayah Blora", ""),
]


class Command(BaseCommand):
    help = "Mengisi data awal website. Aman dijalankan berulang."

    def handle(self, *args, **options):
        Profil.objects.update_or_create(pk=1, defaults=PROFIL)

        Pengurus.objects.all().delete()
        for urutan, (nama, jabatan) in enumerate(PENGURUS, 1):
            Pengurus.objects.create(nama=nama, jabatan=jabatan, urutan=urutan)

        for urutan, (nama, deskripsi) in enumerate(PROGRAM, 1):
            Layanan.objects.update_or_create(
                nama=nama,
                defaults=dict(ringkasan=deskripsi, deskripsi=deskripsi, urutan=urutan),
            )

        for judul, tgl, ringkasan in BERITA:
            Berita.objects.update_or_create(
                judul=judul,
                defaults=dict(ringkasan=ringkasan, isi=ringkasan,
                              tanggal_terbit=waktu(*tgl), status="terbit"),
            )

        for nama, tgl, tempat, ket in AGENDA:
            Agenda.objects.update_or_create(
                nama=nama, waktu_mulai=waktu(*tgl),
                defaults=dict(tempat=tempat, keterangan=ket),
            )

        Tautan.objects.update_or_create(
            nama="PP Muhammadiyah",
            defaults=dict(url="https://muhammadiyah.or.id", urutan=1),
        )
        self.stdout.write(self.style.SUCCESS("Data awal berhasil diisi."))