import os
import django
from pathlib import Path

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, ActivitiesPage, ActivityItem
from wagtail.models import Page
from wagtail.images.models import Image

def run():
    home_page = HomePage.objects.get(id=3)
    
    # Check if ActivitiesPage already exists
    activities_page = ActivitiesPage.objects.first()
    if not activities_page:
        print("Creating Activities Page...")
        activities_page = ActivitiesPage(
            title="Activities",
            slug="activities",
            hero_title="Plan Your Stay Around the Riviera Calendar",
            hero_description="The Riviera is alive all year round. From world-class sailing regattas to international film festivals and quiet seasonal markets.",
            intro_heading="What's happening in Saint-Tropez & the Riviera",
            intro_description="Your guide to unforgettable moments near the villa."
        )
        home_page.add_child(instance=activities_page)
        activities_page.save_revision().publish()
    
    # Clear existing activities
    activities_page.activities.all().delete()
    
    # Add activities
    data = [
        {
            "title": "Les Voiles de Saint-Tropez",
            "subtitle": "September - October",
            "description": "The most prestigious sailing event on the Riviera. Hundreds of classic and modern yachts gather in the Gulf of Saint Tropez for a week of racing and celebration.",
            "stat_1_text": "Sailing",
            "stat_2_text": "Classic Yachts",
            "stat_3_text": "September",
            "image": "b1.jpg"
        },
        {
            "title": "Cannes Film Festival",
            "subtitle": "May",
            "description": "Experience the glamour and art of the world's most famous film festival, just a short drive along the coast from the peace of the villa.",
            "stat_1_text": "Glamour",
            "stat_2_text": "Film",
            "stat_3_text": "May",
            "image": "b2.jpg"
        },
        {
            "title": "Saint-Tropez Polo Club, Gassin",
            "subtitle": "April - September",
            "description": "High-goal polo matches in a beautiful setting just minutes from the villa. Enjoy the sport, the atmosphere, and the stunning views of Gassin.",
            "stat_1_text": "Sport",
            "stat_2_text": "Polo",
            "stat_3_text": "Summer",
            "image": "b3.jpg"
        },
        {
            "title": "Summer Festivals & Riviera Living",
            "subtitle": "July - August",
            "description": "From jazz under the stars to open-air concerts and local village festivals, the summer months are filled with music and culture.",
            "stat_1_text": "Music",
            "stat_2_text": "Festivals",
            "stat_3_text": "July/August",
            "image": "dis5.png"
        },
        {
            "title": "Sailing, Markets, Vineyards & Coastal Living",
            "subtitle": "Year-round",
            "description": "Explore the local markets of Saint-Tropez and Cogolin, visit world-class vineyards, or simply enjoy the coastal paths and hidden beaches.",
            "stat_1_text": "Local",
            "stat_2_text": "Wine",
            "stat_3_text": "Explore",
            "image": "dis6.png"
        }
    ]
    
    for item in data:
        img_obj = Image.objects.filter(title=item["image"]).first()
        ActivityItem.objects.create(
            page=activities_page,
            title=item["title"],
            subtitle=item["subtitle"],
            description=item["description"],
            main_image=img_obj,
            stat_1_text=item["stat_1_text"],
            stat_2_text=item["stat_2_text"],
            stat_3_text=item["stat_3_text"]
        )
        print(f"Added activity: {item['title']}")
        
    activities_page.save_revision().publish()
    print("Activities Page initialized and published!")

if __name__ == "__main__":
    run()
