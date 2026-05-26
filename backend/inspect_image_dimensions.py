import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from wagtail.images.models import Image

recent_images = Image.objects.filter(id__gte=50).order_by('id')
print(f"Total recent images: {recent_images.count()}")
for img in recent_images:
    print(f"ID: {img.id:3} | Title: {img.title:40} | Dimensions: {img.width}x{img.height} | File: {img.file.name}")
