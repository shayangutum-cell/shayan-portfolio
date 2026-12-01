from rest_framework import generics, status, views
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.http import HttpResponse, HttpResponseRedirect
from django.utils import timezone
from datetime import timedelta
import mimetypes
import os
import re

from .models import About, Skill, Service, VisitorLog
from .serializers import AboutSerializer, SkillSerializer, ServiceSerializer, VisitorLogSerializer
from .storage import (
    ImageUploadError,
    upload_avatar_to_cloud_if_configured,
    validate_image_upload,
)
from projects.models import Project
from contact.models import ContactMessage

# Security Constraints for File Uploads
ALLOWED_CV_EXTENSIONS = {'.pdf', '.doc', '.docx'}
ALLOWED_IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.gif'}
MAX_CV_BYTES = 15 * 1024 * 1024     # 15 MB
MAX_IMAGE_BYTES = 10 * 1024 * 1024  # 10 MB

def get_client_ip(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        return x_forwarded_for.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


class AboutView(views.APIView):
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get(self, request, *args, **kwargs):
        about = About.objects.first()
        if not about:
            about = About.objects.create(
                name="Shayan Ali",
                professional_title="Full-Stack Developer & AI Developer",
                introduction="I am a Computer Science student and aspiring Full-Stack Developer passionate about building modern web applications, solving real-world problems, and exploring Artificial Intelligence.",
                biography="I am a Computer Science student at KIU with a deep passion for full-stack engineering, clean architecture, and practical AI implementations.",
                location="remote work",
                education="Computer Science Student, Karakoram International University (KIU)",
                semester="3rd Semester",
                email="shayanali33@gmail.com",
                github_url="https://github.com",
                linkedin_url="https://linkedin.com/in/shayan-ali",
                youtube_url="https://youtube.com",
            )
        serializer = AboutSerializer(about, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request, *args, **kwargs):
        about = About.objects.first()
        if not about:
            about = About.objects.create()

        # Validate CV File Upload if provided
        cv_upload = request.FILES.get('cv_file')
        if cv_upload:
            ext = os.path.splitext(cv_upload.name)[1].lower()
            if ext not in ALLOWED_CV_EXTENSIONS:
                return Response({
                    "success": False,
                    "message": f"Invalid CV format '{ext}'. Allowed formats: PDF, DOC, DOCX."
                }, status=status.HTTP_400_BAD_REQUEST)
            if cv_upload.size > MAX_CV_BYTES:
                return Response({
                    "success": False,
                    "message": "CV file size exceeds 15MB limit."
                }, status=status.HTTP_400_BAD_REQUEST)

        # Validate Avatar Image Upload if provided
        avatar_upload = request.FILES.get('avatar')
        validated_avatar = None
        if avatar_upload:
            try:
                validated_avatar = validate_image_upload(avatar_upload, max_bytes=MAX_IMAGE_BYTES)
            except ImageUploadError as exc:
                return Response({
                    "success": False,
                    "message": str(exc)
                }, status=status.HTTP_400_BAD_REQUEST)

        serializer = AboutSerializer(about, data=request.data, partial=True, context={'request': request})
        if not serializer.is_valid():
            return Response({
                "success": False,
                "message": "Failed to update profile",
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)

        cloud_url = None
        if validated_avatar:
            raw_bytes, content_type, filename, avatar_hash = validated_avatar
            try:
                cloud_url = upload_avatar_to_cloud_if_configured(raw_bytes, filename, content_type)
            except ImageUploadError as exc:
                return Response({
                    "success": False,
                    "message": str(exc)
                }, status=status.HTTP_400_BAD_REQUEST)

        # Handle file removal if requested
        if request.data.get('remove_cv') in ('true', True, '1'):
            if about.cv_file:
                about.cv_file.delete(save=False)
                about.cv_file = None

        if request.data.get('remove_avatar') in ('true', True, '1'):
            if about.avatar:
                about.avatar.delete(save=False)
                about.avatar = None
            about.avatar_url = ""
            about.avatar_data = None
            about.avatar_content_type = ""
            about.avatar_filename = ""
            about.avatar_hash = ""

        about = serializer.save()

        if validated_avatar:
            raw_bytes, content_type, filename, avatar_hash = validated_avatar
            if about.avatar:
                about.avatar.delete(save=False)
                about.avatar = None
            if cloud_url:
                about.avatar_url = cloud_url
                about.avatar_data = None
            else:
                about.avatar_url = ""
                about.avatar_data = raw_bytes
            about.avatar_content_type = content_type
            about.avatar_filename = filename
            about.avatar_hash = avatar_hash
            about.save()

        refreshed = AboutSerializer(about, context={'request': request})
        return Response({
            "success": True,
            "message": "Profile updated successfully!",
            "data": refreshed.data
        }, status=status.HTTP_200_OK)

    def put(self, request, *args, **kwargs):
        return self.patch(request, *args, **kwargs)


class AboutAvatarView(views.APIView):
    """
    Publicly serves the persisted profile picture from database or cloud storage URL.
    """
    permission_classes = [AllowAny]
    throttle_classes = []

    def get(self, request, *args, **kwargs):
        about = About.objects.first()
        if not about:
            return HttpResponse(status=404)

        if about.avatar_url:
            return HttpResponseRedirect(about.avatar_url)

        raw_bytes = None
        content_type = about.avatar_content_type or 'image/jpeg'
        etag = f'"{about.avatar_hash}"' if about.avatar_hash else None

        if about.avatar_data:
            raw_bytes = bytes(about.avatar_data)
        elif about.avatar:
            try:
                with about.avatar.open('rb') as avatar_file:
                    raw_bytes = avatar_file.read()
                guessed, _ = mimetypes.guess_type(about.avatar.name)
                if guessed:
                    content_type = guessed
            except (OSError, ValueError):
                raw_bytes = None

        if not raw_bytes:
            return HttpResponse(status=404)

        if etag and request.META.get('HTTP_IF_NONE_MATCH') == etag:
            not_modified = HttpResponse(status=304)
            not_modified['ETag'] = etag
            return not_modified

        response = HttpResponse(raw_bytes, content_type=content_type)
        response['Content-Length'] = str(len(raw_bytes))
        response['Content-Disposition'] = 'inline'
        response['Access-Control-Allow-Origin'] = '*'
        if etag:
            response['ETag'] = etag
        if request.GET.get('v'):
            response['Cache-Control'] = 'public, max-age=31536000, immutable'
        else:
            response['Cache-Control'] = 'public, max-age=300, must-revalidate'
        return response


class SkillListCreateView(generics.ListCreateAPIView):
    queryset = Skill.objects.all().order_by('display_order', 'id')
    serializer_class = SkillSerializer


class SkillDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    lookup_field = 'pk'


class ServiceListCreateView(generics.ListCreateAPIView):
    queryset = Service.objects.all().order_by('display_order', 'id')
    serializer_class = ServiceSerializer


class ServiceDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    lookup_field = 'pk'


class TrackVisitorView(views.APIView):
    """
    Client-side analytics tracking endpoint with rate limiting.
    """
    throttle_scope = 'telemetry'

    def post(self, request):
        ip = get_client_ip(request)
        page_path = str(request.data.get('page_path', '/'))[:255]
        user_agent = request.META.get('HTTP_USER_AGENT', '')[:1000]
        referrer = str(request.data.get('referrer', request.META.get('HTTP_REFERER', '')))[:500]

        VisitorLog.objects.create(
            ip_address=ip,
            page_path=page_path,
            user_agent=user_agent,
            referrer=referrer
        )
        return Response({"status": "recorded"}, status=status.HTTP_200_OK)


class TrackCVDownloadView(views.APIView):
    """
    Increments CV download counter when a client clicks download.
    """
    throttle_scope = 'telemetry'

    def post(self, request):
        about = About.objects.first()
        if about:
            about.cv_downloads += 1
            about.save(update_fields=['cv_downloads'])
            return Response({"success": True, "cv_downloads": about.cv_downloads})
        return Response({"success": False}, status=status.HTTP_404_NOT_FOUND)


class AdminStatsView(views.APIView):
    """
    Comprehensive real-time website monitoring telemetry for the Admin Dashboard.
    """
    def get(self, request):
        now = timezone.now()
        last_24h = now - timedelta(hours=24)
        last_7d = now - timedelta(days=7)

        total_visits = VisitorLog.objects.count()
        visits_24h = VisitorLog.objects.filter(created_at__gte=last_24h).count()
        visits_7d = VisitorLog.objects.filter(created_at__gte=last_7d).count()
        unique_ips = VisitorLog.objects.values('ip_address').distinct().count()

        about = About.objects.first()
        cv_downloads = about.cv_downloads if about else 0

        total_messages = ContactMessage.objects.count()
        unread_messages = ContactMessage.objects.filter(is_read=False).count()
        messages_24h = ContactMessage.objects.filter(created_at__gte=last_24h).count()

        total_projects = Project.objects.count()
        featured_projects = Project.objects.filter(featured=True).count()
        total_skills = Skill.objects.count()
        total_services = Service.objects.count()

        recent_messages = ContactMessage.objects.all().order_by('-created_at')[:5]
        recent_messages_data = [
            {
                "id": m.id,
                "name": m.name,
                "email": m.email,
                "subject": m.subject,
                "message": m.message,
                "is_read": m.is_read,
                "created_at": m.created_at.strftime("%Y-%m-%d %H:%M"),
            }
            for m in recent_messages
        ]

        recent_visitors = VisitorLog.objects.all().order_by('-created_at')[:8]
        recent_visitors_data = [
            {
                "id": v.id,
                "ip_address": v.ip_address or "Unknown",
                "page_path": v.page_path,
                "created_at": v.created_at.strftime("%Y-%m-%d %H:%M:%S"),
            }
            for v in recent_visitors
        ]

        return Response({
            "overview": {
                "total_visits": total_visits,
                "visits_24h": visits_24h,
                "visits_7d": visits_7d,
                "unique_visitors": unique_ips,
                "cv_downloads": cv_downloads,
                "total_messages": total_messages,
                "unread_messages": unread_messages,
                "messages_24h": messages_24h,
                "total_projects": total_projects,
                "featured_projects": featured_projects,
                "total_skills": total_skills,
                "total_services": total_services,
                "server_health": "online",
                "timestamp": now.strftime("%Y-%m-%d %H:%M:%S"),
            },
            "recent_messages": recent_messages_data,
            "recent_visitors": recent_visitors_data,
        })


class AdminLoginView(views.APIView):
    """
    Admin authentication for the dashboard.
    Rate limited to 5 attempts per minute to block brute-force attacks.
    """
    throttle_scope = 'admin_auth'

    def post(self, request):
        username = request.data.get('username', '').strip()
        password = request.data.get('password', '').strip()

        if not username or not password:
            return Response({
                "success": False,
                "message": "Username and password are required."
            }, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=password)
        if user is not None and (user.is_staff or user.is_superuser):
            return Response({
                "success": True,
                "message": "Welcome to your Admin Dashboard, " + user.username,
                "user": {
                    "username": user.username,
                    "email": user.email,
                    "is_superuser": user.is_superuser,
                },
                "token": f"admin_session_{user.id}_{int(timezone.now().timestamp())}"
            }, status=status.HTTP_200_OK)

        return Response({
            "success": False,
            "message": "Invalid credentials. Please verify your username and password."
        }, status=status.HTTP_401_UNAUTHORIZED)


class AdminChangePasswordView(views.APIView):
    """
    Change password for admin with rate limiting.
    """
    throttle_scope = 'admin_auth'

    def post(self, request):
        username = request.data.get('username', '').strip()
        current_password = request.data.get('current_password', '').strip()
        new_password = request.data.get('new_password', '').strip()

        if not new_password or len(new_password) < 8:
            return Response({
                "success": False,
                "message": "New password must be at least 8 characters long."
            }, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=current_password)
        if user is not None:
            user.set_password(new_password)
            user.save()
            return Response({
                "success": True,
                "message": "Password changed successfully! Please keep your new password safe."
            }, status=status.HTTP_200_OK)

        return Response({
            "success": False,
            "message": "Current password is incorrect."
        }, status=status.HTTP_400_BAD_REQUEST)
