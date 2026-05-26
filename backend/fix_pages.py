import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from wagtail.models import Page
from home.models import ExploreVillaPage, SurroundingsPage, PropertyDetailsPage

def fix():
    pages = Page.objects.filter(id__in=[5, 6, 7])
    for p in pages:
        p = p.specific
        p.unpublish()
        p.save_revision().publish()
        print(f"Re-published: {p.title} (ID: {p.id})")

if __name__ == "__main__":
    fix()