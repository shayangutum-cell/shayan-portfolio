from django.conf import settings
from django.urls import reverse
from rest_framework import serializers
from .models import About, Skill, Service, VisitorLog


class AboutSerializer(serializers.ModelSerializer):
    avatar = serializers.SerializerMethodField()

    class Meta:
        model = About
        fields = [
            'id',
            'name',
            'professional_title',
            'introduction',
            'biography',
            'location',
            'education',
            'semester',
            'email',
            'github_url',
            'linkedin_url',
            'youtube_url',
            'avatar',
            'avatar_url',
            'cv_file',
            'cv_downloads',
            'updated_at',
        ]

    def get_avatar(self, obj):
        if obj.avatar_url:
            return obj.avatar_url

        has_stored_image = bool(obj.avatar_data) or bool(obj.avatar)
        if not has_stored_image:
            return None

        version = obj.avatar_hash or (
            str(int(obj.updated_at.timestamp())) if obj.updated_at else '1'
        )
        avatar_path = f"{reverse('api-about-avatar')}?v={version}"

        public_base = getattr(settings, 'PUBLIC_API_BASE_URL', '')
        if public_base:
            return f"{public_base}{avatar_path}"

        request = self.context.get('request')
        if request is not None:
            return request.build_absolute_uri(avatar_path)

        return avatar_path


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = [
            'id',
            'name',
            'icon',
            'category',
            'display_order',
            'proficiency',
        ]


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            'id',
            'title',
            'description',
            'icon',
            'display_order',
        ]


class VisitorLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = VisitorLog
        fields = [
            'id',
            'ip_address',
            'page_path',
            'user_agent',
            'referrer',
            'created_at',
        ]
