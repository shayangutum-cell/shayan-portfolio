from django.contrib import admin
from .models import Project

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'display_order', 'featured', 'technologies', 'created_at')
    list_editable = ('display_order', 'featured')
    search_fields = ('title', 'description', 'technologies')
    list_filter = ('featured', 'created_at')
    prepopulated_fields = {'slug': ('title',)}
