from io import BytesIO
import json
from unittest.mock import MagicMock, patch

from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from PIL import Image
from rest_framework import status
from rest_framework.test import APIClient

from core.models import About, Skill, Service


def make_test_image_bytes(fmt='PNG', color=(30, 144, 255)):
    buf = BytesIO()
    img = Image.new('RGB', (24, 24), color=color)
    img.save(buf, format=fmt)
    return buf.getvalue()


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

    def test_avatar_upload_persists_in_db_and_serves_public_url(self):
        img_bytes = make_test_image_bytes(fmt='PNG')
        upload = SimpleUploadedFile('profile.png', img_bytes, content_type='image/png')

        patch_resp = self.client.patch('/api/about/', {
            'name': 'Shayan Ali',
            'avatar': upload,
        }, format='multipart')
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertTrue(patch_resp.data.get('success'))

        returned_url = patch_resp.data['data']['avatar']
        self.assertIsNotNone(returned_url)
        self.assertIn('/api/about/avatar/', returned_url)
        self.assertIn('?v=', returned_url)

        # Fresh anonymous visitor fetch sees the same public avatar URL
        public_resp = APIClient().get('/api/about/')
        self.assertEqual(public_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(public_resp.data['avatar'], returned_url)

        # Public avatar endpoint returns exact image bytes & ETag
        avatar_resp = APIClient().get('/api/about/avatar/?v=test')
        self.assertEqual(avatar_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(avatar_resp['Content-Type'], 'image/png')
        self.assertEqual(avatar_resp.content, img_bytes)
        etag = avatar_resp['ETag']

        # Conditional GET returns 304 Not Modified
        cached_resp = APIClient().get('/api/about/avatar/?v=test', HTTP_IF_NONE_MATCH=etag)
        self.assertEqual(cached_resp.status_code, status.HTTP_304_NOT_MODIFIED)

    def test_avatar_upload_rejects_invalid_image(self):
        bad_file = SimpleUploadedFile('fake.png', b'not-an-image', content_type='image/png')
        resp = self.client.patch('/api/about/', {'avatar': bad_file}, format='multipart')
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(resp.data.get('success'))

    def test_avatar_removal_clears_public_url(self):
        img_bytes = make_test_image_bytes(fmt='JPEG')
        upload = SimpleUploadedFile('photo.jpg', img_bytes, content_type='image/jpeg')
        self.client.patch('/api/about/', {'avatar': upload}, format='multipart')

        remove_resp = self.client.patch('/api/about/', {'remove_avatar': 'true'}, format='multipart')
        self.assertEqual(remove_resp.status_code, status.HTTP_200_OK)
        self.assertIsNone(remove_resp.data['data']['avatar'])

        public_resp = APIClient().get('/api/about/')
        self.assertIsNone(public_resp.data['avatar'])

        avatar_resp = APIClient().get('/api/about/avatar/')
        self.assertEqual(avatar_resp.status_code, status.HTTP_404_NOT_FOUND)

    @override_settings(PUBLIC_API_BASE_URL='https://api.shayan.dev')
    def test_public_api_base_url_override(self):
        img_bytes = make_test_image_bytes(fmt='PNG')
        upload = SimpleUploadedFile('avatar.png', img_bytes, content_type='image/png')
        resp = self.client.patch('/api/about/', {'avatar': upload}, format='multipart')
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertTrue(resp.data['data']['avatar'].startswith('https://api.shayan.dev/api/about/avatar/?v='))

    @patch.dict('os.environ', {'CLOUDINARY_CLOUD_NAME': 'demo', 'CLOUDINARY_UPLOAD_PRESET': 'preset1'})
    @patch('core.storage.urllib.request.urlopen')
    def test_optional_cloudinary_upload_stores_cloud_url(self, mock_urlopen):
        mock_resp = MagicMock()
        mock_resp.read.return_value = json.dumps({
            'secure_url': 'https://res.cloudinary.com/demo/image/upload/v1/avatar.png'
        }).encode('utf-8')
        mock_resp.__enter__.return_value = mock_resp
        mock_urlopen.return_value = mock_resp

        img_bytes = make_test_image_bytes(fmt='PNG')
        upload = SimpleUploadedFile('avatar.png', img_bytes, content_type='image/png')
        resp = self.client.patch('/api/about/', {'avatar': upload}, format='multipart')
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(
            resp.data['data']['avatar'],
            'https://res.cloudinary.com/demo/image/upload/v1/avatar.png'
        )
        redirect_resp = APIClient().get('/api/about/avatar/')
        self.assertEqual(redirect_resp.status_code, status.HTTP_302_FOUND)
        self.assertEqual(
            redirect_resp['Location'],
            'https://res.cloudinary.com/demo/image/upload/v1/avatar.png'
        )
