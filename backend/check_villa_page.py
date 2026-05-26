import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage

def check():
    p = ExploreVillaPage.objects.filter(slug='explore-villa').first()
    if not p:
        print("Explore Villa Page not found.")
        return
    
    print(f"Page: {p.title} ({p.slug})")
    print(f"Hero Title: {p.hero_title}")
    print(f"Hero Image: {p.hero_image}")
    print(f"Sections: {p.sections.count()}")
    for s in p.sections.all():
        print(f"  - {s.title}: {s.main_image} (Thumbnails: {s.thumbnails.count()})")

if __name__ == "__main__":
    check()
