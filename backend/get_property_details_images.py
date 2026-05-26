import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import PropertyDetailsPage

p = PropertyDetailsPage.objects.first()
if p:
    print("=== FIELDS ===")
    for field in p._meta.get_fields():
        if not field.is_relation or field.many_to_one:
            val = getattr(p, field.name, None)
            if 'image' in field.name or 'map' in field.name:
                print(f"{field.name}: {val}")
else:
    print("No page found")
