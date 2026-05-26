import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage

page = ExploreVillaPage.objects.live().first()
if page:
    print(f"Page: {page.title}")
    print(f"Exp Heading: {page.exp_heading}")
    images = page.exp_images.all()
    print(f"Total Images: {len(images)}")
    for i, img in enumerate(images):
        print(f"Image {i}: {img.image.title} (ID: {img.image.id})")
else:
    print("Page not found")
