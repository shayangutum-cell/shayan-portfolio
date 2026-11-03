from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from core.models import About, Skill, Service

class PortfolioSecurityAndApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='testadmin', password='Password123!')
        
        # Seed test profile
        self.about = About.objects.create(
            name="Shayan Ali",
            professional_title="Full-Stack Developer",
            introduction="Building intelligent software.",
            biography="Detailed bio here.",
            email="test@example.com"
        )
        
        # Seed test skill
        self.skill = Skill.objects.create(
            name="Python",
            icon="python",
            category="backend",
            proficiency="90%"
        )

        # Seed test service
        self.service = Service.objects.create(
            title="Web Development",
            description="Modern web apps",
            icon="server"
        )

    def test_public_about_endpoint(self):
        response = self.client.get('/api/about/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data.get('name'), 'Shayan Ali')

    def test_public_skills_endpoint(self):
        response = self.client.get('/api/skills/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(len(response.data) >= 1)

    def test_public_services_endpoint(self):
        response = self.client.get('/api/services/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(len(response.data) >= 1)

    def test_profile_update_success(self):
        response = self.client.put('/api/about/', {
            'name': 'Shayan Ali Updated',
            'professional_title': 'Lead Architect',
            'introduction': 'Intro',
            'biography': 'Bio',
            'email': 'test@example.com'
        }, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data.get('data', {}).get('name'), 'Shayan Ali Updated')

    def test_visitor_telemetry_endpoint(self):
        response = self.client.post('/api/track/', {'page': '/projects'}, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
