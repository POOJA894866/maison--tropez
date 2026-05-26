import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from wagtail.images.models import Image

images = Image.objects.all().order_by('id')
print("Image URLs:")
for img in images:
    print(f"ID: {img.id:3} | Title: {img.title:40} | URL: /media/{img.file.name}")
