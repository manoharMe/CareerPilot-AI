from django.core.management.base import BaseCommand, CommandError

from core.services.gemini_service import (
    generate_text,
    GeminiServiceError
)


class Command(BaseCommand):

    help = "Test the CareerPilot AI Gemini integration"

    def handle(self, *args, **options):

        try:

            result = generate_text(
                prompt=(
                    "Reply with exactly: "
                    "CareerPilot AI connection successful."
                ),
                max_output_tokens=256
            )

            self.stdout.write(result)

            self.stdout.write(
                self.style.SUCCESS(
                    "Gemini API integration successful!"
                )
            )

        except GeminiServiceError as error:

            raise CommandError(str(error)) from None