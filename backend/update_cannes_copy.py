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
    print("Found ActivitiesPage!")
    # Cannes Film Festival
    cannes = p.activities.filter(title__icontains="Cannes").first()
    if cannes:
        cannes.description = "A globally recognised event attracting filmmakers, celebrities and international visitors. While based in Cannes, the entire Riviera benefits from the energy and demand."
        cannes.stat_1_text = "Glamour"
        cannes.stat_2_text = "Space"
        cannes.stat_3_text = "Calm"
        cannes.save()
        print("Updated Cannes Film Festival database fields successfully!")

        # Save and publish ActivitiesPage revision to propagate to Next.js API
        revision = p.save_revision()
        revision.publish()
        print("Successfully published ActivitiesPage revision with new Cannes copy!")
    else:
        print("Cannes Film Festival activity item not found in DB")
else:
    print("No ActivitiesPage found")
