from rest_framework import serializers
from .models import About, Skill, Service, VisitorLog

class AboutSerializer(serializers.ModelSerializer):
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
            'cv_file',
            'cv_downloads',
            'updated_at',
        ]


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
