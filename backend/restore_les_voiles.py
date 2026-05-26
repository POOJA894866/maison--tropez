import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import ActivitiesPage, ActivityItem
from wagtail.images.models import Image

def run():
    activities_page = ActivitiesPage.objects.first()
    if not activities_page:
        print("Activities Page not found!")
        return

    # Check if "Les Voiles de Saint-Tropez" exists
    les_voiles = activities_page.activities.filter(title__icontains="Voiles").first()
    
    if les_voiles:
        print("Les Voiles de Saint-Tropez already exists! Shifting to first position.")
        # Shift all activities
        activities = list(activities_page.activities.order_by('sort_order'))
        # Remove les_voiles from the list
        activities = [a for a in activities if a.id != les_voiles.id]
        # Put les_voiles at the front
        activities.insert(0, les_voiles)
        # Update sort_order
        for idx, act in enumerate(activities):
            act.sort_order = idx
            act.save()
    else:
        print("Les Voiles de Saint-Tropez is missing. Creating and putting at first position.")
        # Shift all existing activities' sort_order by +1
        for act in activities_page.activities.all():
            if act.sort_order is None:
                act.sort_order = 0
            act.sort_order += 1
            act.save()
            
        # Create new one
        img_obj = Image.objects.filter(title="b1.jpg").first()
        ActivityItem.objects.create(
            page=activities_page,
            title="Les Voiles de Saint-Tropez",
            subtitle="September - October",
            description="The most prestigious sailing event on the Riviera. Hundreds of classic and modern yachts gather in the Gulf of Saint Tropez for a week of racing and celebration.",
            main_image=img_obj,
            stat_1_text="Sailing",
            stat_2_text="Classic Yachts",
            stat_3_text="September",
            sort_order=0
        )
        
    activities_page.save_revision().publish()
    print("Successfully restored Les Voiles de Saint-Tropez as the first item!")

if __name__ == "__main__":
    run()
