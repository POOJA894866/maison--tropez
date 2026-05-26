import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import HomePage

home = HomePage.objects.live().first()
if home:
    print("HOME COMFORTS IMAGES:")
    if hasattr(home, 'home_comforts_images'):
        images = home.home_comforts_images.all()
        for idx, img_item in enumerate(images):
            print(f"  [{idx}]: {img_item.image}")
else:
    print("No HomePage found!")
