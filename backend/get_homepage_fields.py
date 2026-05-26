import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage

p = HomePage.objects.first()
if p:
    print("=== HomePage Fields ===")
    for field in p._meta.get_fields():
        if not field.is_relation or field.many_to_one:
            print(f"{field.name}: {getattr(p, field.name, None)}")
else:
    print("No HomePage found")
