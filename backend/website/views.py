from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import filters, generics, mixins, viewsets
from rest_framework.pagination import PageNumberPagination
from rest_framework.throttling import ScopedRateThrottle
from .models import *
from .permissions import IsStaf
from .serializers import *


class Enam(PageNumberPagination):
    page_size = 6


class ProfilView(generics.RetrieveAPIView):
    serializer_class = ProfilSerializer

    def get_object(self):
        return get_object_or_404(Profil)


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    lookup_field = "slug"


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BeritaSerializer
    lookup_field = "slug"
    pagination_class = Enam
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer

    def get_queryset(self):
        qs, waktu = Agenda.objects.all(), self.request.query_params.get("waktu")
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=timezone.now()).order_by("-waktu_mulai")
        if waktu == "akan-datang":
            qs = qs.filter(waktu_mulai__gte=timezone.now())
        return qs.order_by("waktu_mulai")


class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tautan.objects.all()
    serializer_class = TautanSerializer


class KirimPesan(generics.CreateAPIView):
    authentication_classes = []
    serializer_class = PesanSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "pesan"


class KelolaBerita(viewsets.ModelViewSet):
    queryset = Berita.objects.all()
    serializer_class = BeritaSerializer
    permission_classes = [IsStaf]


class KelolaPesan(mixins.ListModelMixin, mixins.RetrieveModelMixin,
                  mixins.UpdateModelMixin, viewsets.GenericViewSet):
    queryset = Pesan.objects.all()
    serializer_class = PesanKelolaSerializer
    permission_classes = [IsStaf]
