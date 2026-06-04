import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from wagtail.images.models import Image
for img in Image.objects.all():
    print(img.title)
