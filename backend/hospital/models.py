from django.db import models
from django.contrib.auth.models import User


class Doctor(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    name = models.CharField(max_length=100)

    email = models.EmailField()

    phone = models.CharField(max_length=10)

    specialization = models.CharField(max_length=100)

    qualification = models.CharField(max_length=200)

    experience = models.IntegerField()

    gender = models.CharField(max_length=10)

    date_of_birth = models.DateField()

    photo = models.ImageField(
        upload_to="doctors/",
        blank=True,
        null=True
    )

    address = models.TextField()

    def __str__(self):

        return self.name


class Patient(models.Model):

    doctor = models.ForeignKey(
        Doctor,
        on_delete=models.CASCADE,
        related_name="patients"
    )

    name = models.CharField(max_length=100)

    age = models.IntegerField()

    gender = models.CharField(max_length=10)

    phone = models.CharField(max_length=10)

    disease = models.CharField(max_length=200)

    address = models.TextField()

    admitted_date = models.DateField(
        auto_now_add=True
    )

    def __str__(self):

        return self.name