import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import ActivitiesPage, ActivityItem

p = ActivitiesPage.objects.first()
if p:
    print("=== ActivitiesPage Fields ===")
    for field in p._meta.get_fields():
        print(f"ActivitiesPage Field: {field.name}")
    
    first_activity = p.activities.first()
    if first_activity:
        print("\n=== ActivityItem Fields ===")
        for field in first_activity._meta.get_fields():
            print(f"ActivityItem Field: {field.name}")
else:
    print("No ActivitiesPage found")
