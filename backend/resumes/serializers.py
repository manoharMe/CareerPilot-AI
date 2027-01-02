from rest_framework import serializers


class ResumeUploadSerializer(serializers.Serializer):

    file = serializers.FileField(
        allow_empty_file=False
    )

    def validate_file(self, file):

        max_size = 5 * 1024 * 1024

        if file.size > max_size:

            raise serializers.ValidationError(
                "PDF file size must not exceed 5 MB."
            )

        if not file.name.lower().endswith(".pdf"):

            raise serializers.ValidationError(
                "Only PDF files are allowed."
            )

        header = file.read(5)

        file.seek(0)

        if header != b"%PDF-":

            raise serializers.ValidationError(
                "The uploaded file is not a valid PDF."
            )

        return file