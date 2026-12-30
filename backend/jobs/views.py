from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError

from .models import JobApplication
from .serializers import JobApplicationSerializer
from .pagination import JobPagination


class JobApplicationViewSet(viewsets.ModelViewSet):

    serializer_class = JobApplicationSerializer

    permission_classes = [IsAuthenticated]

    pagination_class = JobPagination

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter
    ]

    search_fields = [
        'company_name',
        'job_title',
        'location'
    ]

    ordering_fields = [
        'created_at',
        'applied_date',
        'company_name',
        'id'
    ]

    ordering = ['-created_at', '-id']


    def get_queryset(self):

        user = self.request.user

        queryset = JobApplication.objects.filter(
            user=user
        )

        if self.action == 'list':

            application_status = self.request.query_params.get(
                'status'
            )

            if application_status:

                if application_status not in JobApplication.Status.values:

                    raise ValidationError({
                        "status": "Invalid application status"
                    })

                queryset = queryset.filter(
                    status=application_status
                )

        return queryset


    def perform_create(self, serializer):

        serializer.save(
            user=self.request.user
        )