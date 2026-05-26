import os
import django
import json

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from wagtail.models import Page
from home.models import HomePage, ActivitiesPage, ActivityItem, ExploreVillaPage, VillaSectionItem, SurroundingsPage, PropertyDetailsPage
from wagtail.images.models import Image

def get_image(name):
    try:
        return Image.objects.get(title__icontains=name.split('.')[0])
    except:
        return None

def seed():
    # Get Root
    root = Page.objects.get(id=1)
    
    # Check if Home exists
    home = HomePage.objects.live().first()
    if not home:
        print("Home page not found!")
        return

    # Create Explore Villa Page
    if not ExploreVillaPage.objects.filter(slug='explore-villa').exists():
        explore_page = ExploreVillaPage(
            title="Explore Villa",
            slug="explore-villa",
            hero_title="Step Inside Your Private Escape",
            hero_description="Step inside and discover a private escape designed for slow living and complete rest."
        )
        home.add_child(instance=explore_page)
        explore_page.save_revision().publish()
        
        # Add Sections
        with open('../frontend/src/data/explore-villa.json', 'r') as f:
            villa_data = json.load(f)
            
        for i, section in enumerate(villa_data['sections']):
            item = VillaSectionItem(
                page=explore_page,
                title=section['title'],
                subtitle=section['subtitle'],
                description=section['description'],
                main_image=get_image(section['image']),
                reverse_layout=(i % 2 == 1)
            )
            item.save()
        print("Created Explore Villa Page")

    # Create Surroundings Page
    if not SurroundingsPage.objects.filter(slug='surroundings').exists():
        sur_page = SurroundingsPage(
            title="Surroundings",
            slug="surroundings",
            heading="The best of the South of France",
            description="Surrounded by vineyards and forest, yet minutes from Saint Tropez."
        )
        home.add_child(instance=sur_page)
        sur_page.save_revision().publish()
        print("Created Surroundings Page")

    # Create/Update Property Details Page
    pd_page = PropertyDetailsPage.objects.filter(slug='property-details').first()
    if not pd_page:
        pd_page = PropertyDetailsPage(
            title="Property Details",
            slug="property-details",
        )
        home.add_child(instance=pd_page)
    
    pd_page.hero_heading = "Your Private Residence Guide"
    pd_page.hero_description = "This space has been created to ensure everything feels seamless from the moment you arrive. Take a few moments to familiarise yourself before your journey, so that when you reach the villa, you can fully switch off and settle in with ease."
    
    pd_page.arrival_heading = "Arrival"
    pd_page.arrival_address = "(INSERT FULL ADDRESS)"
    pd_page.arrival_from_nice = "Allow approximately 1 hour 30 minutes. Follow the A8 motorway towards Saint-Tropez, exiting towards Le Muy, then continue through Sainte-Maxime before crossing into the Gulf of Saint-Tropez."
    pd_page.arrival_from_toulon = "Allow approximately 1 hour 15 minutes. Follow signs towards Hyères, then La Londe-les-Maures and continue along the coastal route towards Cogolin and Saint-Tropez."
    pd_page.arrival_final_approach = "As you come into the local area, you will pass vineyards and quiet countryside roads. The entrance to the villa is set just off the road, offering privacy and space. The gate will be clearly visible as you approach."
    pd_page.arrival_parking = "Private parking is available within the grounds. You can drive straight in and park close to the house."
    
    pd_page.access_heading = "Access"
    pd_page.access_subheading = "Everything has been designed to make your arrival simple and stress-free."
    pd_page.access_gate_code = "[CODE]"
    pd_page.access_house_entry = "[INSERT KEY SAFE OR DOOR CODE DETAILS]"
    
    pd_page.wifi_heading = "Wi-Fi"
    pd_page.wifi_network = "[NETWORK NAME]"
    pd_page.wifi_password = "[PASSWORD]"
    
    pd_page.save_revision().publish()
    
    # Add steps if none exist
    if pd_page.settling_steps.count() == 0:
        from home.models import PropertyDetailsStep
        steps = [
            ("Arrival", "Secure entry through the main gates and find your way to the villa front door."),
            ("Orientation", "A quick tour of the living spaces and how to operate essential amenities."),
            ("Explore", "Take some time to settle into your room and explore the estate grounds."),
            ("Relax", "Your stay has begun. Enjoy the peace of the vineyards and the Mediterranean sun.")
        ]
        for title, desc in steps:
            PropertyDetailsStep.objects.create(page=pd_page, title=title, description=desc)
    
    # Add house sections if none exist
    if pd_page.house_sections.count() == 0:
        from home.models import PropertyDetailsHouseSection
        house_data = [
            ("Kitchen", "Fully equipped professional grade kitchen with high-end appliances."),
            ("Living Space", "A spacious, light-filled area designed for comfort and relaxation."),
            ("Laundry", "Separate laundry room with washing machine and tumble dryer."),
            ("Air Conditioning", "All bedrooms and living spaces are equipped with silent AC units.")
        ]
        for title, desc in house_data:
            PropertyDetailsHouseSection.objects.create(page=pd_page, title=title, description=desc)
    
    print("Updated Property Details Page with full content and house sections")

if __name__ == "__main__":
    seed()
