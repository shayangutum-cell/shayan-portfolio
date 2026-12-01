"""
URL configuration for portfolio backend.
"""
from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse

from core.views import (
    AboutView,
    AboutAvatarView,
    SkillListCreateView, 
    SkillDetailView, 
    ServiceListCreateView, 
    ServiceDetailView,
    AdminStatsView,
    TrackVisitorView,
    TrackCVDownloadView,
    AdminLoginView,
    AdminChangePasswordView
)
from projects.views import ProjectListCreateView, ProjectDetailView
from contact.views import (
    ContactMessageCreateView,
    ContactMessageListView,
    ContactMessageDetailView
)

def api_root(request):
    return JsonResponse({
        "message": "Welcome to Shayan Ali Portfolio REST API",
        "frontend_url": "http://localhost:5173",
        "endpoints": {
            "about": "/api/about/",
            "about_avatar": "/api/about/avatar/",
            "skills": "/api/skills/",
            "services": "/api/services/",
            "projects": "/api/projects/",
            "contact": "/api/contact/",
            "admin_stats": "/api/admin/stats/",
            "admin_login": "/api/admin/login/",
            "contact_messages": "/api/contact/messages/",
            "django_admin": "/admin/",
        }
    })

urlpatterns = [
    path('', api_root, name='root'),
    path('api/', api_root, name='api-root'),
    path('admin/', admin.site.urls),

    # Core Profile & Management APIs
    path('api/about/', AboutView.as_view(), name='api-about'),
    path('api/about/avatar/', AboutAvatarView.as_view(), name='api-about-avatar'),
    path('api/skills/', SkillListCreateView.as_view(), name='api-skills-list'),
    path('api/skills/<int:pk>/', SkillDetailView.as_view(), name='api-skill-detail'),
    path('api/services/', ServiceListCreateView.as_view(), name='api-services-list'),
    path('api/services/<int:pk>/', ServiceDetailView.as_view(), name='api-service-detail'),

    # Projects APIs
    path('api/projects/', ProjectListCreateView.as_view(), name='api-projects-list'),
    path('api/projects/<int:id>/', ProjectDetailView.as_view(), name='api-project-detail'),

    # Contact & Client Inquiries APIs
    path('api/contact/', ContactMessageCreateView.as_view(), name='api-contact'),
    path('api/contact/messages/', ContactMessageListView.as_view(), name='api-contact-messages-list'),
    path('api/contact/messages/<int:pk>/', ContactMessageDetailView.as_view(), name='api-contact-message-detail'),

    # Client Monitoring, Telemetry & Analytics
    path('api/track/', TrackVisitorView.as_view(), name='api-track-visitor'),
    path('api/track/cv-download/', TrackCVDownloadView.as_view(), name='api-track-cv-download'),
    path('api/admin/stats/', AdminStatsView.as_view(), name='api-admin-stats'),
    path('api/admin/login/', AdminLoginView.as_view(), name='api-admin-login'),
    path('api/admin/change-password/', AdminChangePasswordView.as_view(), name='api-admin-change-password'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
