from django.db import models
from django.utils import timezone
from django.utils.text import slugify


def slug_unik(obj, teks):
    dasar = slugify(teks)[:200] or "item"
    slug, n = dasar, 2
    while type(obj).objects.filter(slug=slug).exclude(pk=obj.pk).exists():
        slug, n = f"{dasar}-{n}", n + 1
    return slug


def teks(n=200, **kw):
    return models.CharField(max_length=n, **kw)


def gambar(folder):
    return models.ImageField(upload_to=folder, blank=True)


class Profil(models.Model):
    JENIS = [(x, x) for x in ["PRM", "AUM pendidikan", "AUM kesehatan",
                              "AUM sosial", "AUM ekonomi", "AUM lainnya"]]
    nama = teks()
    nama_singkat = teks(50)
    jenis = teks(30, choices=JENIS)
    organisasi_induk = teks(blank=True)
    tagline = teks(blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Satu misi per baris")
    alamat = models.TextField(blank=True)
    telepon = teks(30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = teks(blank=True)
    hero = gambar("hero/")
    angka1_label = teks(50, blank=True)
    angka1_nilai = teks(50, blank=True)
    angka2_label = teks(50, blank=True)
    angka2_nilai = teks(50, blank=True)
    angka3_label = teks(50, blank=True)
    angka3_nilai = teks(50, blank=True)

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = teks()
    jabatan = teks()
    periode = teks(30, blank=True)
    foto = gambar("pengurus/")
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]


class Layanan(models.Model):
    nama = teks()
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = teks(300, blank=True)
    deskripsi = models.TextField(blank=True)
    gambar = gambar("layanan/")
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]

    def save(self, *args, **kwargs):
        self.slug = self.slug or slug_unik(self, self.nama)
        super().save(*args, **kwargs)


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(status="terbit", tanggal_terbit__lte=timezone.now())


class Berita(models.Model):
    judul = teks()
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = teks(300, blank=True)
    isi = models.TextField()
    sampul = gambar("berita/")
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = teks(10, choices=[("draf", "Draf"), ("terbit", "Terbit")], default="draf")
    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit"]

    def save(self, *args, **kwargs):
        self.slug = self.slug or slug_unik(self, self.judul)
        super().save(*args, **kwargs)


class Agenda(models.Model):
    nama = teks()
    waktu_mulai = models.DateTimeField()
    tempat = teks()
    keterangan = models.TextField(blank=True)


class Pesan(models.Model):
    nama = teks()
    email = models.EmailField()
    subjek = teks()
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]


class Tautan(models.Model):
    nama = teks()
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
