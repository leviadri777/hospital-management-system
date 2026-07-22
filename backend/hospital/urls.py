from django.urls import path

from .views import (
    RegisterAPIView,
    DoctorListCreateAPIView,
    DoctorRetrieveUpdateDeleteAPIView,
    PatientListCreateAPIView,
    PatientRetrieveUpdateDeleteAPIView,
    ProfileAPIView,
)

urlpatterns = [
    path(
        "register/",
        RegisterAPIView.as_view(),
        name="register",
    ),

    # Doctor APIs

    path(
        "doctors/",
        DoctorListCreateAPIView.as_view(),
        name="doctor-list-create",
    ),

    path(
        "doctors/<int:pk>/",
        DoctorRetrieveUpdateDeleteAPIView.as_view(),
        name="doctor-detail",
    ),

    # Patient APIs

    path(
        "patients/",
        PatientListCreateAPIView.as_view(),
        name="patient-list-create",
    ),

    path(
        "patients/<int:pk>/",
        PatientRetrieveUpdateDeleteAPIView.as_view(),
        name="patient-detail",
    ),
    path(
        "profile/",
        ProfileAPIView.as_view(),
        name="profile",
    ),

]