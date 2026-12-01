"""
Persistent image validation and optional cloud storage helper for portfolio media.
"""

from io import BytesIO
import hashlib
import json
import mimetypes
import os
import time
import urllib.error
import urllib.request
import uuid

from PIL import Image, UnidentifiedImageError

ALLOWED_IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.gif'}
MAX_IMAGE_BYTES = 10 * 1024 * 1024  # 10 MB

PIL_FORMAT_TO_MIME = {
    'JPEG': 'image/jpeg',
    'JPG': 'image/jpeg',
    'PNG': 'image/png',
    'WEBP': 'image/webp',
    'GIF': 'image/gif',
}


class ImageUploadError(ValueError):
    """Raised when an uploaded image fails format, size, or integrity validation."""


def validate_image_upload(uploaded_file, max_bytes=MAX_IMAGE_BYTES):
    """
    Validate an uploaded image file and return (raw_bytes, content_type, filename, sha256_prefix).
    """
    filename = os.path.basename(getattr(uploaded_file, 'name', '') or 'avatar.jpg')
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise ImageUploadError(
            f"Invalid image format '{ext}'. Allowed formats: JPG, PNG, WEBP, GIF."
        )

    if getattr(uploaded_file, 'size', 0) > max_bytes:
        raise ImageUploadError("Profile picture size exceeds 10MB limit.")

    if hasattr(uploaded_file, 'seek'):
        uploaded_file.seek(0)
    raw_bytes = uploaded_file.read()
    if not raw_bytes:
        raise ImageUploadError("Uploaded image file is empty.")
    if len(raw_bytes) > max_bytes:
        raise ImageUploadError("Profile picture size exceeds 10MB limit.")

    try:
        with Image.open(BytesIO(raw_bytes)) as img:
            img_format = (img.format or '').upper()
            img.verify()
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ImageUploadError("Uploaded file is not a valid or supported image.") from exc

    content_type = PIL_FORMAT_TO_MIME.get(img_format)
    if not content_type:
        guessed, _ = mimetypes.guess_type(filename)
        content_type = guessed or getattr(uploaded_file, 'content_type', '') or 'image/jpeg'

    avatar_hash = hashlib.sha256(raw_bytes).hexdigest()[:16]
    return raw_bytes, content_type, filename, avatar_hash


def _build_multipart_body(fields, file_field_name, filename, content_type, file_bytes):
    boundary = f"----PortfolioBoundary{uuid.uuid4().hex}"
    chunks = []

    for key, value in fields.items():
        chunks.append(f"--{boundary}\r\n".encode('utf-8'))
        chunks.append(
            f'Content-Disposition: form-data; name="{key}"\r\n\r\n{value}\r\n'.encode('utf-8')
        )

    chunks.append(f"--{boundary}\r\n".encode('utf-8'))
    chunks.append(
        (
            f'Content-Disposition: form-data; name="{file_field_name}"; filename="{filename}"\r\n'
            f"Content-Type: {content_type}\r\n\r\n"
        ).encode('utf-8')
    )
    chunks.append(file_bytes)
    chunks.append(f"\r\n--{boundary}--\r\n".encode('utf-8'))

    return b"".join(chunks), f"multipart/form-data; boundary={boundary}"


def upload_avatar_to_cloud_if_configured(raw_bytes, filename, content_type):
    """
    Upload avatar bytes to Cloudinary if CLOUDINARY_CLOUD_NAME and either
    CLOUDINARY_UPLOAD_PRESET or (CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET)
    are configured in environment variables.

    Returns the public HTTPS URL on success, or None if cloud storage is not configured.
    """
    cloud_name = os.getenv('CLOUDINARY_CLOUD_NAME', '').strip()
    if not cloud_name:
        return None

    upload_preset = os.getenv('CLOUDINARY_UPLOAD_PRESET', '').strip()
    api_key = os.getenv('CLOUDINARY_API_KEY', '').strip()
    api_secret = os.getenv('CLOUDINARY_API_SECRET', '').strip()
    folder = os.getenv('CLOUDINARY_FOLDER', 'shayan-portfolio/profile').strip()

    fields = {'folder': folder}
    if api_key and api_secret:
        timestamp = str(int(time.time()))
        params = {'folder': folder, 'timestamp': timestamp}
        if upload_preset:
            params['upload_preset'] = upload_preset
        to_sign = "&".join(f"{k}={params[k]}" for k in sorted(params)) + api_secret
        signature = hashlib.sha1(to_sign.encode('utf-8')).hexdigest()
        fields.update({
            'api_key': api_key,
            'timestamp': timestamp,
            'signature': signature,
        })
        if upload_preset:
            fields['upload_preset'] = upload_preset
    elif upload_preset:
        fields['upload_preset'] = upload_preset
    else:
        return None

    body, multipart_header = _build_multipart_body(
        fields=fields,
        file_field_name='file',
        filename=filename,
        content_type=content_type,
        file_bytes=raw_bytes,
    )
    endpoint = f"https://api.cloudinary.com/v1_1/{cloud_name}/image/upload"
    req = urllib.request.Request(
        endpoint,
        data=body,
        headers={'Content-Type': multipart_header},
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            payload = json.loads(resp.read().decode('utf-8'))
            return payload.get('secure_url') or payload.get('url')
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        raise ImageUploadError(f"Cloud image upload failed: {exc}") from exc
