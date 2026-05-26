import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage, ExploreVillaExperienceImage

page = ExploreVillaPage.objects.live().first()
if page:
    # Delete images with sort_order None (the ghosts)
    ghosts = page.exp_images.filter(sort_order__isnull=True)
    count = ghosts.count()
    ghosts.delete()
    print(f"Deleted {count} ghost images.")
    
    # Also ensure the remaining ones are ordered correctly
    images = page.exp_images.all().order_by('id')
    for i, img in enumerate(images):
        img.sort_order = i
        img.save()
    print("Reset sort_order for remaining images.")
else:
    print("Page not found")
