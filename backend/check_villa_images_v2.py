import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage

page = ExploreVillaPage.objects.live().first()
if page:
    images = page.exp_images.all().order_by('sort_order')
    print(f"Total Images: {len(images)}")
    for i, img in enumerate(images):
        print(f"Index {i} (sort_order {img.sort_order}): {img.image.title} (ID: {img.image.id})")
else:
    print("Page not found")
