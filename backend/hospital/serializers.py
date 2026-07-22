from rest_framework import serializers
from .models import Doctor, Patient
from django.contrib.auth.models import User


class DoctorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Doctor
        fields = "__all__"
        read_only_fields = ["user"]


class PatientSerializer(serializers.ModelSerializer):

    class Meta:

        model = Patient

        fields = "__all__"

        read_only_fields = ["doctor"]

class UserSerializer(serializers.ModelSerializer):

    class Meta:

        model = User

        fields = ["id", "username", "email", "password"]

        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }

    def create(self, validated_data):

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
        )

        return user        