from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import (
    api_view,
    permission_classes,
    parser_classes
)

from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from rest_framework import status

from .serializers import ResumeUploadSerializer

from .services.pdf_service import (
    extract_pdf_text,
    ResumeExtractionError
)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser])
def extract_resume(request):

    serializer = ResumeUploadSerializer(
        data=request.data
    )

    serializer.is_valid(raise_exception=True)

    file = serializer.validated_data['file']

    try:

        result = extract_pdf_text(file)

        response = Response({

            "message": "Resume text extracted successfully",

            "filename": file.name,

            "page_count": result["page_count"],

            "character_count": result["character_count"],

            "text": result["text"]

        }, status=status.HTTP_200_OK)

        response["Cache-Control"] = "no-store"

        return response

    except ResumeExtractionError as error:

        return Response(
            {"error": str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )