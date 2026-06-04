import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, HomeComfortsImage

home = HomePage.objects.live().first()
images = HomeComfortsImage.objects.filter(page=home)
print(f'Count: {images.count()}')
for img in images:
    print(img.image.title)
