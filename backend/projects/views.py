from rest_framework import generics
from .models import Project
from .serializers import ProjectSerializer

class ProjectListCreateView(generics.ListCreateAPIView):
    queryset = Project.objects.all().order_by('display_order', '-created_at')
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        featured_param = self.request.query_params.get('featured')
        if featured_param is not None:
            if featured_param.lower() in ('true', '1'):
                queryset = queryset.filter(featured=True)
            elif featured_param.lower() in ('false', '0'):
                queryset = queryset.filter(featured=False)
        return queryset


class ProjectDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    lookup_field = 'id'
