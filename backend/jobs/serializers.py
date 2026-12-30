from rest_framework import serializers
from .models import JobApplication


class JobApplicationSerializer(serializers.ModelSerializer):

    status_display = serializers.CharField(
        source='get_status_display',
        read_only=True
    )


    class Meta:

        model = JobApplication

        fields = [
            'id',
            'company_name',
            'job_title',
            'location',
            'application_url',
            'status',
            'status_display',
            'applied_date',
            'notes',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'status_display',
            'created_at',
            'updated_at'
        ]


    def validate_application_url(self, value):

        if value and not value.lower().startswith(
            ('http://', 'https://')
        ):

            raise serializers.ValidationError(
                "Only HTTP and HTTPS links are allowed."
            )

        return value