from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from .models import Berita, Pesan, Profil


class ApiTest(APITestCase):
    def test_publik_200(self):
        for url in ["pengurus", "layanan", "berita", "agenda", "tautan"]:
            self.assertEqual(self.client.get(f"/api/{url}/").status_code, 200)

    def test_draf_404(self):
        b = Berita.objects.create(judul="Uji", isi="isi")
        self.assertEqual(self.client.get(f"/api/berita/{b.slug}/").status_code, 404)

    def test_pesan_valid(self):
        data = {"nama": "A", "email": "a@x.com", "subjek": "S", "pesan": "x" * 25}
        self.assertEqual(self.client.post("/api/pesan/", data).status_code, 201)
        self.assertEqual(Pesan.objects.count(), 1)

    def test_pesan_invalid(self):
        self.assertEqual(self.client.post("/api/pesan/", {}).status_code, 400)

    def test_kelola_tanpa_token(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)

    def test_staf_dan_non_staf(self):
        for nama, staf, kode in [("staf", True, 201), ("biasa", False, 403)]:
            User.objects.create_user(nama, password="uji-12345", is_staff=staf)
            token = self.client.post("/api/auth/token/",
                                     {"username": nama, "password": "uji-12345"}).data["access"]
            res = self.client.post("/api/kelola/berita/", {"judul": "J", "isi": "i"},
                                   HTTP_AUTHORIZATION=f"Bearer {token}")
            self.assertEqual(res.status_code, kode)

    def test_profil_200(self):
        Profil.objects.create(nama="MI Uji", nama_singkat="MI", jenis="AUM", visi="v", misi="m")
        self.assertEqual(self.client.get("/api/profil/").status_code, 200)