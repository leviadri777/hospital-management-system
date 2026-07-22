from rest_framework.generics import (
    CreateAPIView,
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
    RetrieveAPIView,
)
from rest_framework import filters
from rest_framework.permissions import IsAuthenticated

from .models import Doctor, Patient
from .serializers import (
    UserSerializer,
    DoctorSerializer,
    PatientSerializer,
)



# ==========================
# Doctor APIs
# ==========================

class DoctorListCreateAPIView(ListCreateAPIView):

    serializer_class = DoctorSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Doctor.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class DoctorRetrieveUpdateDeleteAPIView(
    RetrieveUpdateDestroyAPIView
):

    queryset = Doctor.objects.all()

    serializer_class = DoctorSerializer

    permission_classes = [IsAuthenticated]


# ==========================
# Patient APIs
# ==========================

class PatientListCreateAPIView(ListCreateAPIView):

    serializer_class = PatientSerializer

    permission_classes = [IsAuthenticated]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter,
    ]

    search_fields = [
        "name",
        "disease",
        "phone",
    ]

    ordering_fields = [
        "name",
        "age",
        "id",
    ]

    ordering = ["id"]

    def get_queryset(self):

        doctor = Doctor.objects.get(user=self.request.user)

        return Patient.objects.filter(doctor=doctor)

    def perform_create(self, serializer):

        doctor = Doctor.objects.get(user=self.request.user)

        serializer.save(doctor=doctor)


class PatientRetrieveUpdateDeleteAPIView(
    RetrieveUpdateDestroyAPIView
):

    serializer_class = PatientSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        doctor = Doctor.objects.get(user=self.request.user)

        return Patient.objects.filter(doctor=doctor)
    

class RegisterAPIView(CreateAPIView):

    serializer_class = UserSerializer    


class ProfileAPIView(RetrieveAPIView):

    serializer_class = DoctorSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return Doctor.objects.get(
            user=self.request.user
        )    