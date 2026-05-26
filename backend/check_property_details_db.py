import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import PropertyDetailsPage

pages = PropertyDetailsPage.objects.all()
for p in pages:
    print(f"Page ID: {p.id}")
    print(f"Title: {p.title}")
    print(f"Live: {p.live}")
    print(f"Has unpublished changes: {p.has_unpublished_changes}")
    print(f"Departure Heading: '{p.departure_heading}'")
    print(f"Departure Text: '{p.departure_text}'")
    
    latest_rev = p.get_latest_revision()
    if latest_rev:
        print(f"Latest Revision ID: {latest_rev.id}")
        print(f"Latest Revision Created: {latest_rev.created_at}")
        rev_data = latest_rev.as_object()
        print(f"Latest Revision Departure Text: '{getattr(rev_data, 'departure_text', None)}'")
    print("-" * 50)
