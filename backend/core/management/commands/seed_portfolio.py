from django.core.management.base import BaseCommand
from core.models import About, Skill, Service
from projects.models import Project

class Command(BaseCommand):
    help = "Seed portfolio database with Shayan Ali profile data"

    def handle(self, *args, **options):
        self.stdout.write("Seeding portfolio data...")

        # 1. Seed About Profile
        about, created = About.objects.get_or_create(
            id=1,
            defaults={
                "name": "Shayan Ali",
                "professional_title": "Full-Stack Developer & AI Developer",
                "introduction": "I am a Computer Science student and aspiring Full-Stack Developer passionate about building modern web applications, solving real-world problems, and exploring Artificial Intelligence.",
                "biography": (
                    "I am a Computer Science student at Karakoram International University (KIU). "
                    "I have a deep passion for building modern, high-performance web applications, "
                    "working with scalable backend systems, and harnessing the power of Artificial Intelligence "
                    "to solve meaningful real-world challenges. My journey combines strong computer science "
                    "fundamentals with practical, hands-on development across modern frontend and backend stacks."
                ),
                "location": "remote work",
                "education": "Computer Science, Karakoram International University (KIU)",
                "semester": "3rd Semester",
                "email": "shayanali33@gmail.com",
                "github_url": "https://github.com",
                "linkedin_url": "https://linkedin.com/in/shayan-ali",
                "youtube_url": "https://youtube.com",
            }
        )
        if not created:
            about.name = "Shayan Ali"
            about.professional_title = "Full-Stack Developer & AI Developer"
            about.introduction = "I am a Computer Science student and aspiring Full-Stack Developer passionate about building modern web applications, solving real-world problems, and exploring Artificial Intelligence."
            about.education = "Computer Science, Karakoram International University (KIU)"
            about.location = "remote work"
            about.linkedin_url = "https://linkedin.com/in/shayan-ali"
            about.youtube_url = "https://youtube.com"
            about.save()
        self.stdout.write(self.style.SUCCESS("[OK] Profile info seeded."))

        # 2. Seed Skills in EXACT specified order:
        # 1. Python
        # 2. React.js
        # 3. C++
        # 4. Tailwind CSS
        # 5. GitHub
        # 6. Problem Solving
        Skill.objects.all().delete()
        skills_data = [
            {"name": "Python", "icon": "python", "category": "Programming Languages", "display_order": 1},
            {"name": "React.js", "icon": "react", "category": "Frontend Development", "display_order": 2},
            {"name": "C++", "icon": "cpp", "category": "Systems & Problem Solving", "display_order": 3},
            {"name": "Tailwind CSS", "icon": "tailwind", "category": "UI & Styling", "display_order": 4},
            {"name": "GitHub", "icon": "github", "category": "Version Control & DevOps", "display_order": 5},
            {"name": "Problem Solving", "icon": "problem-solving", "category": "Core Competencies", "display_order": 6},
        ]
        for item in skills_data:
            Skill.objects.create(**item)
        self.stdout.write(self.style.SUCCESS("[OK] Skills seeded in exact required order."))

        # 3. Seed Services
        Service.objects.all().delete()
        services_data = [
            {
                "title": "Frontend Development",
                "description": "Crafting pixel-perfect, responsive user interfaces with modern React, Tailwind CSS, and smooth micro-interactions.",
                "icon": "layout",
                "display_order": 1,
            },
            {
                "title": "React.js Development",
                "description": "Building component-driven, state-managed, highly interactive single-page applications with clean hooks and architecture.",
                "icon": "react",
                "display_order": 2,
            },
            {
                "title": "Backend Development",
                "description": "Designing secure, modular server-side architectures, RESTful APIs, authentication, and database schemas.",
                "icon": "server",
                "display_order": 3,
            },
            {
                "title": "Django Development",
                "description": "Developing robust backend applications using Django and Django REST Framework with clean ORM queries and admin tooling.",
                "icon": "django",
                "display_order": 4,
            },
            {
                "title": "AI Integration",
                "description": "Integrating LLMs, conversational assistants, and prompt engineering into web applications to create smart solutions.",
                "icon": "bot",
                "display_order": 5,
            },
            {
                "title": "Website Development",
                "description": "End-to-end full-stack web solutions from concept to deployment, focusing on performance, accessibility, and sleek UI/UX.",
                "icon": "globe",
                "display_order": 6,
            },
        ]
        for item in services_data:
            Service.objects.create(**item)
        self.stdout.write(self.style.SUCCESS("[OK] Services seeded."))

        # 4. Seed Projects
        Project.objects.all().delete()
        projects_data = [
            {
                "title": "DevTrack",
                "slug": "devtrack-project-management-platform",
                "description": "A comprehensive project management and workflow platform. Designed with clean dashboard interfaces, task tracking, and structured backend architecture.",
                "technologies": "React, Django, PostgreSQL, Tailwind CSS",
                "github_url": "https://github.com",
                "live_demo_url": "",
                "featured": True,
                "display_order": 1,
            },
            {
                "title": "AI Chatbot",
                "slug": "ai-chatbot-conversational-app",
                "description": "An intelligent conversational application leveraging cutting-edge LLM APIs to deliver real-time, context-aware assistance with a modern chat UI.",
                "technologies": "React, Gemini API, Tailwind CSS, Python",
                "github_url": "https://github.com",
                "live_demo_url": "",
                "featured": True,
                "display_order": 2,
            },
            {
                "title": "Student Portal",
                "slug": "student-portal-management-system",
                "description": "A streamlined student application and academic records management system with role-based access, form workflows, and backend API integration.",
                "technologies": "React, Django REST, SQLite/PostgreSQL, Tailwind CSS",
                "github_url": "https://github.com",
                "live_demo_url": "",
                "featured": True,
                "display_order": 3,
            },
            {
                "title": "Glassmorphic Portfolio",
                "slug": "glassmorphic-portfolio-website",
                "description": "A high-performance modern developer portfolio featuring frosted glassmorphism, glowing ambient lighting, and dynamic Django REST API integration.",
                "technologies": "React, Tailwind CSS, Framer Motion, Django",
                "github_url": "https://github.com",
                "live_demo_url": "",
                "featured": True,
                "display_order": 4,
            },
        ]
        for item in projects_data:
            Project.objects.create(**item)
        self.stdout.write(self.style.SUCCESS("[OK] Projects seeded."))
        self.stdout.write(self.style.SUCCESS("All portfolio data successfully initialized!"))
