from rest_framework import serializers
from .models import *


def buat(model_, **meta):
    Meta = type("Meta", (), {"model": model_, "fields": "__all__", **meta})
    return type(f"{model_.__name__}Serializer", (serializers.ModelSerializer,), {"Meta": Meta})


ProfilSerializer = buat(Profil)
PengurusSerializer = buat(Pengurus)
LayananSerializer = buat(Layanan)
BeritaSerializer = buat(Berita, read_only_fields=["slug"])
AgendaSerializer = buat(Agenda)
TautanSerializer = buat(Tautan)
PesanKelolaSerializer = buat(Pesan, read_only_fields=["nama", "email", "subjek", "pesan"])


class PesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pesan
        fields = ["nama", "email", "subjek", "pesan"]

    def validate_pesan(self, value):
        if len(value) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return value
