from rest_framework import generics, status
from rest_framework.response import Response
from .models import ContactMessage
from .serializers import ContactMessageSerializer

class ContactMessageCreateView(generics.CreateAPIView):
    """
    Public Contact Form Submission endpoint with Rate Limiting (5/min per IP)
    and Spam Honeypot protection.
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    throttle_scope = 'contact'

    def perform_create(self, serializer):
        x_forwarded_for = self.request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0].strip()
        else:
            ip = self.request.META.get('REMOTE_ADDR')
        serializer.save(ip_address=ip)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            return Response(
                {
                    "success": True,
                    "message": "Thank you, Shayan has received your message and will get back to you shortly!",
                    "data": serializer.data
                },
                status=status.HTTP_201_CREATED,
                headers=headers
            )
        return Response(
            {
                "success": False,
                "message": "Validation failed. Please verify the submitted information.",
                "errors": serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )


class ContactMessageListView(generics.ListAPIView):
    """
    List all client inquiries for the Admin Dashboard with optional filter.
    """
    serializer_class = ContactMessageSerializer

    def get_queryset(self):
        queryset = ContactMessage.objects.all().order_by('-created_at')
        is_read_param = self.request.query_params.get('is_read')
        if is_read_param is not None:
            if is_read_param.lower() in ('true', '1'):
                queryset = queryset.filter(is_read=True)
            elif is_read_param.lower() in ('false', '0'):
                queryset = queryset.filter(is_read=False)
        return queryset


class ContactMessageDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Manage an individual client message: view details, mark as read/unread, or delete.
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    lookup_field = 'pk'
