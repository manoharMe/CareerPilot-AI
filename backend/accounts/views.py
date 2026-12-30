from django.shortcuts import render

# Create your views here.
from uuid import uuid4

from django.conf import settings
from django.db import IntegrityError

from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from google.auth import exceptions as google_exceptions

from rest_framework.decorators import (
    api_view,
    permission_classes,
    authentication_classes,
    parser_classes
)
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import JSONParser
from rest_framework.response import Response
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken

from .models import User
from .serializers import GoogleLoginSerializer, UserSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
@authentication_classes([])
@parser_classes([JSONParser])
def google_login(request):

    # Step 1: Validate incoming data
    serializer = GoogleLoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    credential = serializer.validated_data['credential']

    # Step 2: Verify the Google ID token
    try:
        user_info = id_token.verify_oauth2_token(
            credential,
            google_requests.Request(),
            settings.GOOGLE_CLIENT_ID
        )

    except google_exceptions.TransportError:

        return Response(
            {"error": "Google verification service unavailable"},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

    except (ValueError, google_exceptions.GoogleAuthError) as error:

        reason = str(error).lower()

        if "audience" in reason:
            print("Google verification failed: Client ID mismatch")

        elif "too early" in reason or "future" in reason:
            print("Google verification failed: System clock mismatch")

        elif "expired" in reason:
            print("Google verification failed: Token expired")

        elif "issuer" in reason:
            print("Google verification failed: Invalid issuer")

        else:
            print("Google verification failed:", type(error).__name__)

        return Response(
            {"error": "Invalid Google ID token"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    # Step 3: Extract verified user information
    google_sub = user_info.get('sub')
    email = (user_info.get('email') or '').strip().lower()

    first_name = (user_info.get('given_name') or '')[:150]
    last_name = (user_info.get('family_name') or '')[:150]

    if not google_sub or not email or not user_info.get('email_verified'):

        return Response(
            {"error": "Google identity or email could not be verified"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Step 4: Find an existing Google user
    user = User.objects.filter(google_sub=google_sub).first()

    # Step 5: Register a new user if necessary
    if user is None:

        if User.objects.filter(email__iexact=email).exists():

            return Response(
                {"error": "An account already exists with this email"},
                status=status.HTTP_409_CONFLICT
            )

        try:
            user = User.objects.create_user(
                username=f"google_{uuid4().hex}",
                email=email,
                google_sub=google_sub,
                first_name=first_name,
                last_name=last_name,
                password=None
            )

        except IntegrityError:

            user = User.objects.filter(
                google_sub=google_sub
            ).first()

            if user is None:

                return Response(
                    {"error": "Unable to create account"},
                    status=status.HTTP_409_CONFLICT
                )

    # Step 6: Check account status
    if not user.is_active:

        return Response(
            {"error": "Account is disabled"},
            status=status.HTTP_403_FORBIDDEN
        )

    # Step 7: Generate application JWT tokens
    refresh = RefreshToken.for_user(user)

    # Step 8: Return the authentication response
    return Response({
        "message": "Google login successful",
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": UserSerializer(user).data
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_profile(request):

    serializer = UserSerializer(request.user)

    return Response(serializer.data)