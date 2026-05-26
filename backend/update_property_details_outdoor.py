import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage
from wagtail.images.models import Image

def seed_outdoor_living():
    try:
        pd_page = PropertyDetailsPage.objects.get(slug='property-details')
        
        pd_page.outdoor_heading = "Outdoor Living"
        pd_page.outdoor_subheading = "This is where the villa really comes into its own."
        pd_page.outdoor_bullets = (
            "The pool is ready for use throughout your stay\n"
            "Sun loungers and shaded areas are positioned for all-day comfort\n"
            "Outdoor dining is set for long lunches and warm evenings\n"
            "BBQ is available for use, perfect for relaxed gathering."
        )
        pd_page.outdoor_note = "Please take care around the pool area, especially with children."
        
        # Try to find images
        img1 = Image.objects.filter(title__icontains="outside4").first()
        if not img1:
            img1 = Image.objects.filter(title__icontains="outside").first()
            
        img2 = Image.objects.filter(title__icontains="pool1").first()
        if not img2:
            img2 = Image.objects.filter(title__icontains="outside3").first()
        if not img2:
            img2 = Image.objects.filter(title__icontains="pool").first()
            
        pd_page.outdoor_image_1 = img1
        pd_page.outdoor_image_2 = img2
        
        pd_page.save_revision().publish()
        print(f"Successfully seeded Outdoor Living: image 1: {img1.title if img1 else 'None'}, image 2: {img2.title if img2 else 'None'}")
    except Exception as e:
        print(f"Error seeding outdoor living: {e}")

if __name__ == "__main__":
    seed_outdoor_living()
