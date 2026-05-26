import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from wagtail.images.models import Image

images = Image.objects.all().order_by('id')
print(f"Total images: {images.count()}")
for img in images:
    print(f"ID: {img.id} | Title: {img.title} | File: {img.file.name}")
