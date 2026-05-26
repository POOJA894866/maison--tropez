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
    for act in p.activities.all():
        print(f"Title: {act.title}")
        print(f"  Subtitle: {act.subtitle}")
        print(f"  Description: {act.description}")
        print(f"  Stat1: {act.stat_1_text}, Stat2: {act.stat_2_text}, Stat3: {act.stat_3_text}")
        print("-" * 40)
else:
    print("No ActivitiesPage found")
