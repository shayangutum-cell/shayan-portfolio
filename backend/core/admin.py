from django.contrib import admin
from .models import About, Skill, Service, VisitorLog

@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ('name', 'professional_title', 'location', 'updated_at', 'cv_downloads')

    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'display_order', 'icon', 'category', 'proficiency')
    list_editable = ('display_order',)
    search_fields = ('name', 'category')
    ordering = ('display_order',)


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'display_order', 'icon')
    list_editable = ('display_order',)
    search_fields = ('title', 'description')
    ordering = ('display_order',)


@admin.register(VisitorLog)
class VisitorLogAdmin(admin.ModelAdmin):
    list_display = ('page_path', 'ip_address', 'created_at')
    ordering = ('-created_at',)
    readonly_fields = ('ip_address', 'page_path', 'user_agent', 'referrer', 'created_at')
