from django.db import models

class About(models.Model):
    name = models.CharField(max_length=150, default="Shayan Ali")
    professional_title = models.CharField(
        max_length=200, 
        default="Full-Stack Developer & AI Developer"
    )
    introduction = models.TextField(
        help_text="Short hero introduction"
    )
    biography = models.TextField(
        help_text="Detailed about me story and background"
    )
    location = models.CharField(max_length=150, default="remote work")
    education = models.CharField(
        max_length=250, 
        default="Computer Science Student, Karakoram International University (KIU)"
    )
    semester = models.CharField(max_length=50, default="3rd Semester", blank=True)
    email = models.EmailField(default="shayanali33@gmail.com")
    github_url = models.URLField(blank=True, default="https://github.com")
    linkedin_url = models.URLField(blank=True, default="https://linkedin.com/in/shayan-ali")
    youtube_url = models.URLField(blank=True, default="https://youtube.com")
    avatar = models.ImageField(upload_to="profile/", blank=True, null=True)
    avatar_url = models.URLField(
        max_length=500,
        blank=True,
        default="",
        help_text="Public cloud or external URL for profile picture"
    )
    avatar_data = models.BinaryField(blank=True, null=True, editable=False)
    avatar_content_type = models.CharField(max_length=100, blank=True, default="")
    avatar_filename = models.CharField(max_length=255, blank=True, default="")
    avatar_hash = models.CharField(max_length=64, blank=True, default="")
    cv_file = models.FileField(upload_to="cv/", blank=True, null=True)
    cv_downloads = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "About Profile"
        verbose_name_plural = "About Profile"

    def __str__(self):
        return f"{self.name} - {self.professional_title}"


class Skill(models.Model):
    name = models.CharField(max_length=100)
    icon = models.CharField(
        max_length=100, 
        help_text="Icon identifier e.g. python, react, cpp, tailwind, github, problem-solving, node, database, aws"
    )
    category = models.CharField(max_length=100, default="Core Skills", blank=True)
    display_order = models.PositiveIntegerField(
        default=1, 
        help_text="Order in which skill is displayed"
    )
    proficiency = models.CharField(max_length=50, blank=True, default="Advanced")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Skill"
        verbose_name_plural = "Skills"

    def __str__(self):
        return f"{self.display_order}. {self.name}"


class Service(models.Model):
    title = models.CharField(max_length=150)
    description = models.TextField()
    icon = models.CharField(
        max_length=100, 
        help_text="Icon identifier e.g. layout, react, server, django, bot, globe, code, database"
    )
    display_order = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Service"
        verbose_name_plural = "Services"

    def __str__(self):
        return self.title


class VisitorLog(models.Model):
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    page_path = models.CharField(max_length=255, default="/")
    user_agent = models.TextField(blank=True, default="")
    referrer = models.CharField(max_length=500, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Visitor Log"
        verbose_name_plural = "Visitor Logs"

    def __str__(self):
        return f"Visit to {self.page_path} at {self.created_at.strftime('%Y-%m-%d %H:%M')}"
