import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage, VillaSectionItem

def update_sections():
    try:
        p = ExploreVillaPage.objects.get(slug='explore-villa')
        # Clear existing sections to avoid duplicates and ensure order
        VillaSectionItem.objects.filter(page=p).delete()
        
        sections = [
            (
                'Living Room', 
                'The living room is designed to be the heart of the home; an inviting space to relax, connect, and entertain. With open layouts, warm textures, and abundant natural light, it effortlessly brings people together while offering the perfect setting for quiet moments and lively conversations alike.'
            ),
            (
                'Kitchen', 
                'Designed for both function and flow, the kitchen blends modern elegance with practical ease. Clean lines, smart storage, and inviting finishes make it a space where cooking becomes a pleasure and gathering comes naturally.'
            ),
            (
                'Bedrooms', 
                'With four thoughtfully designed bedrooms, the villa offers comfort and privacy for every guest. Each room is crafted with calming tones, soft textures, and ample space to relax, creating a peaceful escape at any time of day.'
            ),
            (
                'Bathrooms', 
                'Each bathroom is designed to bring a sense of calm and clarity to your everyday routine. With clean finishes, modern fixtures, and a serene atmosphere, these spaces offer both function and indulgence—perfect for starting your day refreshed or unwinding in quiet comfort.'
            ),
            (
                'Exterior', 
                'Experience the serenity of the outdoors in our private gardens and terraces. Surrounded by ancient oaks and lush greenery, it is the perfect place for morning coffee or evening gatherings under the stars.'
            ),
            (
                'Pool', 
                'Our heated pool is the centerpiece of the outdoor experience. Whether you are swimming laps or lounging by the water, it offers a refreshing escape with beautiful views of the surrounding landscape.'
            )
        ]
        
        for i, (title, desc) in enumerate(sections):
            VillaSectionItem.objects.create(
                page=p,
                title=title,
                description=desc,
                reverse_layout=(i % 2 == 1)
            )
        
        p.save_revision().publish()
        print("Successfully updated all villa sections with reference text.")
    except Exception as e:
        print(f"Error updating sections: {e}")

if __name__ == "__main__":
    update_sections()
