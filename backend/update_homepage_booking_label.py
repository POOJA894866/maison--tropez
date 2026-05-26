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
    print(f"Original book_label: {p.book_label}")
    p.book_label = "Book your Stay"
    revision = p.save_revision()
    revision.publish()
    print(f"Updated book_label to: {p.book_label}")
else:
    print("No HomePage found")
