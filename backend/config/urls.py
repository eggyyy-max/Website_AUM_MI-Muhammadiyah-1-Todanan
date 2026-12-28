from django.conf import settings
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.static import serve
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from website import views as v

router = DefaultRouter()
for nama, view in [("pengurus", v.PengurusViewSet), ("layanan", v.LayananViewSet),
                   ("berita", v.BeritaViewSet), ("agenda", v.AgendaViewSet),
                   ("tautan", v.TautanViewSet), ("kelola/berita", v.KelolaBerita),
                   ("kelola/pesan", v.KelolaPesan)]:
    router.register(nama, view, basename=nama.replace("/", "-"))

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/profil/", v.ProfilView.as_view()),
    path("api/pesan/", v.KirimPesan.as_view()),
    path("api/auth/token/", TokenObtainPairView.as_view()),
    path("api/auth/token/refresh/", TokenRefreshView.as_view()),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema")),
    path("api/", include(router.urls)),
    re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
]