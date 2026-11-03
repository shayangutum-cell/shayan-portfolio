import re
from rest_framework import serializers
from .models import ContactMessage

def sanitize_input(value, max_length=1000):
    """
    Sanitize text input by removing null bytes, stripping whitespace,
    and escaping dangerous script tags.
    """
    if not value or not isinstance(value, str):
        return ""
    # Strip null bytes and control chars
    cleaned = value.replace('\x00', '').strip()
    # Remove obvious script injection attempts
    cleaned = re.sub(r'<script.*?>.*?</script>', '', cleaned, flags=re.IGNORECASE | re.DOTALL)
    return cleaned[:max_length]

class ContactMessageSerializer(serializers.ModelSerializer):
    # Honeypot field for spam bots (hidden field in frontend, bots usually fill it)
    website_url = serializers.CharField(required=False, write_only=True, allow_blank=True)

    class Meta:
        model = ContactMessage
        fields = [
            'id',
            'name',
            'email',
            'subject',
            'message',
            'website_url',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']

    def validate(self, attrs):
        # Spam check: If honeypot field is filled, reject immediately
        honeypot = attrs.pop('website_url', None)
        if honeypot:
            raise serializers.ValidationError({"error": "Spam submission detected."})

        name = sanitize_input(attrs.get('name', ''), max_length=150)
        subject = sanitize_input(attrs.get('subject', ''), max_length=200)
        message = sanitize_input(attrs.get('message', ''), max_length=5000)

        if len(name) < 2:
            raise serializers.ValidationError({"name": "Name must be at least 2 characters long."})

        if len(subject) < 3:
            raise serializers.ValidationError({"subject": "Subject must be at least 3 characters long."})

        if len(message) < 10:
            raise serializers.ValidationError({"message": "Message must be at least 10 characters long."})

        attrs['name'] = name
        attrs['subject'] = subject
        attrs['message'] = message
        return attrs
