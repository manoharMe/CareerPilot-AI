from rest_framework.routers import SimpleRouter
from .views import JobApplicationViewSet


router = SimpleRouter()

router.register(
    r'',
    JobApplicationViewSet,
    basename='job'
)

urlpatterns = router.urls