from rest_framework import serializers
from .models import Project

class ProjectSerializer(serializers.ModelSerializer):
    tech_list = serializers.ReadOnlyField()

    class Meta:
        model = Project
        fields = [
            'id',
            'title',
            'slug',
            'description',
            'image',
            'image_url',
            'technologies',
            'tech_list',
            'github_url',
            'live_demo_url',
            'featured',
            'display_order',
            'created_at',
        ]
