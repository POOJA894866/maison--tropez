import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from wagtail.models import Page
from wagtail.images.models import Image
from home.models import SurroundingsPage, SurroundingsActivity, SurroundingsPlace, SurroundingsPlaceThumbnail, SurroundingsRestaurantImage
from django.core.files import File

def get_image(title):
    return Image.objects.filter(title__icontains=title).first()

def seed_surroundings():
    # Find the Surroundings page
    surroundings_page = SurroundingsPage.objects.first()
    if not surroundings_page:
        print("Surroundings page not found. Please create it in Wagtail admin first.")
        return

    print(f"Updating Surroundings page: {surroundings_page.title}")

    # Set Hero content
    surroundings_page.hero_title = "Beyond the Villa, Saint-Tropez Awaits"
    surroundings_page.hero_description = "Explore a handpicked selection of sailing, sports, and exceptional restaurants that define the Saint-Tropez lifestyle."
    surroundings_page.hero_image = get_image('dis3') or get_image('surroundings')
    
    # Set Restaurant content
    surroundings_page.res_heading = "An Experience to Remember"
    surroundings_page.res_description = "From Michelin-starred dining to beachside bars, the Riviera offers an unparalleled culinary scene that caters to every taste."
    
    surroundings_page.save_revision().publish()

    # Clear existing related items to avoid duplicates during seeding
    surroundings_page.activities.all().delete()
    surroundings_page.places.all().delete()
    surroundings_page.restaurant_images.all().delete()

    # Add Activities
    activities_data = [
        ("Tennis", "Located just a short drive from the villa, the local tennis club offers well-maintained courts and a welcoming atmosphere.", "act1", "Saint-Tropez", "Year round", "Families"),
        ("Golf", "Experience world-class golf at some of the most beautiful courses on the Riviera, featuring challenging layouts.", "act2", "Gassin", "Year round", "Groups"),
        ("Sailing", "The Gulf of Saint-Tropez is a world-renowned destination for sailing, from historic regattas to private yacht charters.", "act3", "Gulf", "Summer", "All ages"),
        ("Karting", "Enjoy high-speed fun at the nearby karting track, perfect for groups and families looking for an adrenaline-filled afternoon.", "act4", "Grimaud", "Year round", "Families"),
    ]

    for title, desc, img_name, s1, s2, s3 in activities_data:
        img = get_image(img_name)
        SurroundingsActivity.objects.create(
            page=surroundings_page,
            title=title,
            description=desc,
            image=img,
            stat_1=s1,
            stat_2=s2,
            stat_3=s3
        )

    # Add Places
    places_data = [
        ("Fondation Carmignac", "Located on the island of Porquerolles, this contemporary art museum is set within a stunning national park.", "dis4"),
        ("Inscription Dans l'Espace", "A beautiful outdoor sculpture and art installation that harmonizes with the natural landscape of the region.", "act1"),
    ]

    for title, desc, img_name in places_data:
        img = get_image(img_name)
        place = SurroundingsPlace.objects.create(
            page=surroundings_page,
            title=title,
            description=desc,
            main_image=img
        )
        # Add some thumbnails
        thumb_img = get_image('act2')
        if thumb_img:
            SurroundingsPlaceThumbnail.objects.create(place=place, image=thumb_img)
        thumb_img2 = get_image('act3')
        if thumb_img2:
            SurroundingsPlaceThumbnail.objects.create(place=place, image=thumb_img2)

    # Add Restaurant Images
    res_imgs = ["dis1", "dis2"]
    for img_name in res_imgs:
        img = get_image(img_name)
        if img:
            SurroundingsRestaurantImage.objects.create(page=surroundings_page, image=img)

    print("Surroundings page seeded successfully!")

if __name__ == "__main__":
    seed_surroundings()
