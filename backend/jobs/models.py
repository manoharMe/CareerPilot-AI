from django.db import models
from django.conf import settings


class JobApplication(models.Model):

    class Status(models.TextChoices):

        SAVED = 'saved', 'Saved'
        APPLIED = 'applied', 'Applied'
        INTERVIEW = 'interview', 'Interview'
        OFFER = 'offer', 'Offer'
        REJECTED = 'rejected', 'Rejected'
        WITHDRAWN = 'withdrawn', 'Withdrawn'


    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='job_applications'
    )

    company_name = models.CharField(max_length=150)

    job_title = models.CharField(max_length=150)

    location = models.CharField(
        max_length=150,
        blank=True
    )

    application_url = models.URLField(
        max_length=500,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SAVED
    )

    applied_date = models.DateField(
        null=True,
        blank=True
    )

    notes = models.TextField(
        max_length=3000,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )


    class Meta:

        ordering = ['-created_at', '-id']

        indexes = [
            models.Index(fields=['user', 'status'])
        ]


    def __str__(self):

        return f"{self.company_name} - {self.job_title}"