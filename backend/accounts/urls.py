from django.urls import path

from rest_framework_simplejwt.views import (
    TokenRefreshView,
    TokenBlacklistView
)

from .views import google_login, user_profile


urlpatterns = [

    path(
        'google/',
        google_login,
        name='google_login'
    ),

    path(
        'me/',
        user_profile,
        name='user_profile'
    ),

    path(
        'refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),

    path(
        'logout/',
        TokenBlacklistView.as_view(),
        name='token_logout'
    ),
]