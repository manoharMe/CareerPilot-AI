from rest_framework import serializers
from .models import User


class GoogleLoginSerializer(serializers.Serializer):

    credential = serializers.CharField(
        write_only=True,
        max_length=10000
    )


class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'email',
            'first_name',
            'last_name'
        ]

        read_only_fields = fields