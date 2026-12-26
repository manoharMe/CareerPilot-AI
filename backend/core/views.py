from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def health_check(request):
    return Response({
        "message": "Welcome to CareerPilot AI",
        "status": "success",
        "version": "1.0.0",
        "developers": 2
    })