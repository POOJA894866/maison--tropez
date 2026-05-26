import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import SurroundingsPage, SurroundingsActivity
from wagtail.models import Page

def seed_content():
    print("Starting content seed for Surroundings page...")
    
    # Get the Surroundings page (usually only one)
    try:
        page = SurroundingsPage.objects.get()
    except SurroundingsPage.DoesNotExist:
        print("SurroundingsPage not found. Please create it in Wagtail first.")
        return

    # 1. Update Category Header
    page.act_heading = "Activities"
    page.act_description = "Enjoy a wide range of premium activities designed for every pace and preference. From relaxing days on the golf course to thrilling yacht outings and energising tennis sessions, there's something for everyone to experience and enjoy."
    page.save_revision().publish()
    print("Updated category header.")

    # 3. Add Activities
    activities_data = [
        {
            "title": "Tennis",
            "description": "Several tennis courts are located near the villa, including:",
            "details": "Tennis Club St Tropez\nRte des Plages, 83990 Saint-Tropez\n+33 (0) 4 94 97 15 52\n\nTennis Club Cogolin\n\nTennis Club Polo",
            "stat_1": "Saint-Tropez", "stat_2": "Year round", "stat_3": "Families"
        },
        {
            "title": "Golf",
            "description": "There are 2 golf courses close to the villa:",
            "details": "Golf Club de Beauvallon\nBoulevard des Collines, 83120 Grimaud\n+33 (0) 4 94 96 16 98\n\nGolf de Saint-Tropez",
            "stat_1": "Grimaud", "stat_2": "Year round", "stat_3": "Premium"
        },
        {
            "title": "Tree Climbing",
            "description": "Grimaud Aventure Park features a variety of sports and leisure activities in Grimaud. Both fun and active, the accrobranche park includes 10 carefully designed courses suited to all levels, from young beginners to thrill-seekers.",
            "details": "Grimaud Aventure\nChemin Bagatin 83310 GRIMAUD\nTel. 06 22 76 63 29\nTel: 06.66.57.37.50",
            "stat_1": "Grimaud", "stat_2": "Seasonal", "stat_3": "Adventure"
        },
        {
            "title": "Karting",
            "description": "An outdoor karting track in the Gulf of Saint-Tropez, with karts for all ages. The 800-metre circuit is open year-round and includes options for races, training, and group events.",
            "details": "37 Carraire d'Aigo Puto\n83310 GRIMAUD\nTel: +33 (0)4 94 56 00 12",
            "stat_1": "Grimaud", "stat_2": "Year round", "stat_3": "Groups"
        },
        {
            "title": "Amusement Park",
            "description": "Azur Park is a lively evening amusement park near Saint-Tropez, offering over 35 attractions for all ages, from thrill rides to family-friendly entertainments.",
            "details": "Azur Park\n51 Rdpt de la Foux, 83580 Gassin\nTelephone: +33 (0)4 94 56 48 39",
            "stat_1": "Gassin", "stat_2": "Evening", "stat_3": "Families"
        },
        {
            "title": "Nautical Activities",
            "description": "Discover the crystal-clear waters of the Mediterranean with a wide range of nautical activities. From exhilarating jet ski rides along the coast to unforgettable scuba diving experiences, the Saint-Tropez area offers something for every sea lover.",
            "details": "Various locations along the coast.\nContact concierge for bookings.",
            "stat_1": "Coastline", "stat_2": "Summer", "stat_3": "Water Sports"
        },
        {
            "title": "Yacht Charter",
            "description": "Experience the Mediterranean in style with luxury yacht charters along the Saint-Tropez coastline. From relaxing day cruises to exclusive private getaways, enjoy stunning views, crystal-clear waters, and a truly unforgettable experience at sea.",
            "details": "Luxury yacht rentals available daily.\nProfessional crew included.",
            "stat_1": "Saint-Tropez", "stat_2": "Year round", "stat_3": "Premium"
        }
    ]

    for data in activities_data:
        act, created = SurroundingsActivity.objects.get_or_create(
            page=page,
            title=data['title']
        )
        act.description = data['description']
        act.details = data.get('details', '')
        act.stat_1 = data.get('stat_1', '')
        act.stat_2 = data.get('stat_2', '')
        act.stat_3 = data.get('stat_3', '')
        act.save()
        print(f"{'Added' if created else 'Updated'} activity: {data['title']}")

    # 4. Add Places to See
    from home.models import SurroundingsPlace
    
    places_data = [
        {
            "title": "Fondation Carmignac",
            "description": "Discover a unique blend of contemporary art and nature at the Fondation Carmignac. Set on the island of Porquerolles, this cultural space showcases over 300 modern artworks alongside temporary exhibitions and immersive artistic experiences in a serene, natural setting."
        },
        {
            "title": "Monastère Notre-Dame de Clémence de La Verne",
            "description": "Nestled in a peaceful natural setting, Monastère Notre-Dame de Clémence de La Verne is a charming historic chapel offering a quiet escape from the bustle. Surrounded by greenery, it's a serene spot to appreciate local heritage and enjoy a moment of calm."
        },
        {
            "title": "Commanderie De Peyrassol",
            "description": "Set amidst vineyards and rolling countryside, Commanderie de Peyrassol combines fine wine, contemporary art, and Provençal charm. Explore the estate's sculpture park, taste its renowned rosés, and enjoy a unique cultural experience in a tranquil setting."
        },
        {
            "title": "Gorges du Verdon",
            "description": "Known as the Grand Canyon of Europe, the Gorges du Verdon offer breathtaking turquoise waters and dramatic limestone cliffs. Perfect for hiking, kayaking, or simply taking in the spectacular panoramic views of one of Provence's most iconic natural wonders."
        }
    ]

    for p_data in places_data:
        place, created = SurroundingsPlace.objects.get_or_create(
            page=page,
            title=p_data['title']
        )
        place.description = p_data['description']
        place.save()
        print(f"{'Added' if created else 'Updated'} place: {p_data['title']}")

    print("Successfully synced all content while preserving images!")

    # Final publish to make sure everything is live
    page.save_revision().publish()
    print("Successfully seeded all content from reference image!")

if __name__ == "__main__":
    seed_content()
