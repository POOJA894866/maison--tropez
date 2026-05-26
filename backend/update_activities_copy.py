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
    # Les Voiles de Saint-Tropez
    voiles = p.activities.filter(title__icontains="Voiles").first()
    if voiles:
        voiles.subtitle = "26 September – 4 October 2026"
        voiles.description = "The highlight of the Riviera calendar. Over 250 of the world's most beautiful yachts gather in Saint-Tropez for a week of racing, elegance and atmosphere. Days are filled with sailing, evenings with harbourside dining and celebration. The energy across the town is exceptional."
        voiles.stat_1_text = "Luxury stays"
        voiles.stat_2_text = "Extended Late Summer Breaks"
        voiles.stat_3_text = "Groups"
        voiles.save()
        print("Updated Les Voiles de Saint-Tropez!")

    # Cannes Film Festival
    cannes = p.activities.filter(title__icontains="Cannes").first()
    if cannes:
        cannes.subtitle = "May"
        cannes.description = "A globally renowned celebration of cinema, red carpet glamour, and world-class films. While based at Cannes, the easy drive from the villa allows you to experience the energy and glamour of the festival before returning to complete peace."
        cannes.stat_1_text = "Cinema"
        cannes.stat_2_text = "Glamour"
        cannes.stat_3_text = "Drive"
        cannes.save()
        print("Updated Cannes Film Festival!")

    # Saint-Tropez Polo Club
    polo = p.activities.filter(title__icontains="Polo").first()
    if polo:
        polo.subtitle = "June - September"
        polo.description = "A seasonal weekend social event bringing family, matches, and drinks to the grounds just minutes from Saint-Tropez. Classic high-speed matches, stylish crowds, and beautiful pastoral views of Gassin make this a premier Riviera day."
        polo.stat_1_text = "Pastoral views"
        polo.stat_2_text = "Family matches & social weekends"
        polo.stat_3_text = "Minutes from town"
        polo.save()
        print("Updated Saint-Tropez Polo Club!")

    # Summer Festivals
    festivals = p.activities.filter(title__icontains="Summer Festivals").first()
    if festivals:
        festivals.subtitle = "July - August"
        festivals.description = "From night music at Ramatuelle to lakeside jazz in Grimaud, summer is dynamic, cultural, and outdoor. Stay with us and experience high-energy festivals, returning to complete privacy when you need it."
        festivals.stat_1_text = "Live Music"
        festivals.stat_2_text = "Ramatuelle & Grimaud venues"
        festivals.stat_3_text = "Night outdoor concerts"
        festivals.save()
        print("Updated Summer Festivals!")

    # Sailing, Markets, Vineyards
    sailing = p.activities.filter(title__icontains="Sailing").first()
    if sailing:
        sailing.subtitle = "Year-round"
        sailing.description = "Beyond the headline events, the region offers something every day."
        sailing.stat_1_text = "Local organic wines"
        sailing.stat_2_text = "Market days"
        sailing.stat_3_text = "Scenic coastal hikes"
        sailing.save()
        print("Updated Sailing, Markets, Vineyards & Coastal Living!")

    # Save and publish ActivitiesPage revision to propagate to Next.js API
    revision = p.save_revision()
    revision.publish()
    print("Successfully published ActivitiesPage revision with premium editorial copy!")
else:
    print("No ActivitiesPage found")
