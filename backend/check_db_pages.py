import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import ActivitiesPage

p = ActivitiesPage.objects.first()
if p:
    print(f"ActivitiesPage ID: {p.id}")
    print(f"hero_title: {p.hero_title}")
    print(f"hero_description: {p.hero_description}")
    print(f"hero_image: {p.hero_image}")
    print(f"intro_heading: {p.intro_heading}")
    print(f"intro_description: {p.intro_description}")
    
    print("\nActivities list count:", p.activities.count())
    for act in p.activities.all():
        print(f"  - Title: {act.title}, Subtitle: {act.subtitle}")
else:
    print("No ActivitiesPage found")
