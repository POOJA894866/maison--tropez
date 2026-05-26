import os
import django
from pathlib import Path

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, HomePageGalleryImage, HomePageReview, HomePageWhatHappensNextStep, HomePageWhyBookBenefit, HomePageConfidenceItem
from wagtail.images.models import Image

def run():
    home_page = HomePage.objects.get(id=3)
    
    # Hero section
    home_page.hero_title = "A private villa near Saint Tropez, designed for slow days and unforgettable nights"
    home_page.hero_description = "Four bedrooms, four bathrooms, heated pool, set within 3,000m² surrounded by vineyards and oak forests. Close to the energy of the Riviera, yet completely your own space to switch off."
    home_page.hero_fine_print = "*Peak summer weeks are limited and typically book several months in advance starting at £7,000."
    
    # Private Setting
    home_page.ps_label = "Private Setting"
    home_page.ps_heading = "A private setting, with the Riviera within easy reach"
    home_page.ps_description = "Hidden among ancient oaks, yet just minutes from Saint Tropez and Pampelonne Beach. Begin your day in complete stillness, and lit with sunset on the terrace or dinner and dancing by the sea along the Riviera coastline."
    
    # Rooms & Amenities
    home_page.ra_label = "Rooms & Amenities"
    home_page.ra_heading = "Space to breathe, designed for real living"
    home_page.ra_description = "High ceilings, natural light, and generous spaces that invite you to slow down. Cook together, eat outside, open the doors and let the day unfold naturally."
    home_page.ra_feature1_title = "Living spaces"
    home_page.ra_feature1_desc = "Open, airy, and quietly luxurious. Space to gather, connect, and relax without ever feeling crowded."
    home_page.ra_feature2_title = "Bedrooms"
    home_page.ra_feature2_desc = "Calm, private, and beautifully simple. Designed for deep rest and slow mornings."
    home_page.ra_button_text = "Discover"
    
    # Retreats & Gatherings
    home_page.rg_label = "Retreats & Gatherings"
    home_page.rg_heading = "Host your vision in a setting made for it"
    home_page.rg_description = "Maison Tropez welcomes more than travelers. Yoga instructors bring their students here to practice among the oaks. Artists and writers organize workshops in the quiet light. Families gather for retreats that matter."
    home_page.rg_button1_text = "Inquire"
    home_page.rg_button2_text = "Next"
    home_page.rg_image_caption_title = "Yoga and wellness retreats"
    home_page.rg_image_caption_desc = "The forest and silence create the perfect foundation for practice and restoration."

    # Outdoor Living
    home_page.olp_label = "Outdoor Living & Pool"
    home_page.olp_heading = "What the villa offers to make your stay seamless"
    home_page.olp_description_1 = "Outdoor living here is effortless and inviting with long lunches under the shade drift into evenings that stretch gently into the night, offering space to gather with others or simply sit back and breathe."
    home_page.olp_description_2 = "Just steps away, the pool becomes a natural extension of this rhythm, a place to cool off, unwind, or spend entire days lounging by the water, where some of the best memories quietly take shape."
    home_page.olp_button_text = "Learn more"
    home_page.olp_outdoor_title = "Outdoor living"
    home_page.olp_outdoor_desc = "Long lunches under shade, evenings that stretch into night. Space to gather, or simply sit and breathe."
    home_page.olp_pool_title = "Pool"
    home_page.olp_pool_desc = "Cool off, unwind, or spend the whole day poolside. This is where most memories are made."

    # Surroundings
    home_page.sur_label = "Surroundings"
    home_page.sur_heading = "The best of the South of France, with complete peace and privacy"
    home_page.sur_description = "Surrounded by vineyards and forest, yet minutes from Saint Tropez. Close enough for beach clubs and restaurants, far enough for complete peace."
    home_page.sur_button_text = "Explore"

    # Save the page
    home_page.save_revision().publish()
    print("Maison Tropez database seeded with content!")

if __name__ == "__main__":
    run()
