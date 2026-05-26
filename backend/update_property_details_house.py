import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage, PropertyDetailsHouseSection
from wagtail.images.models import Image

def update_house_sections():
    try:
        pd_page = PropertyDetailsPage.objects.get(slug='property-details')
        # Clear existing sections to replace them exactly with "The House" cards
        PropertyDetailsHouseSection.objects.filter(page=pd_page).delete()
        
        house_data = [
            (
                "Kitchen", 
                "Fully equipped for relaxed cooking and long, slow meals\nOven and hob are simple to operate via the front controls\nCoffee machine is ready to use, just add water and your chosen pods",
                "kitchen2"
            ),
            (
                "Living Space", 
                "The indoor and outdoor areas are designed to flow together, making it easy to move between shade, sun and evening dining",
                "living1"
            ),
            (
                "Laundry", 
                "Washing machine and dishwasher are located in the kitchen area\nStandard quick cycles are pre-set for ease",
                "kitchen1"
            ),
            (
                "Air Conditioning", 
                "Each room has individual controls, allowing you to set your preferred temperature",
                "bedroom1"
            )
        ]
        
        for title, desc, img_title in house_data:
            # Try to find the matching image in Wagtail
            img = Image.objects.filter(title__icontains=img_title).first()
            if not img:
                # Fallback check
                img = Image.objects.filter(file__icontains=img_title).first()
            
            PropertyDetailsHouseSection.objects.create(
                page=pd_page,
                title=title,
                description=desc,
                image=img
            )
            print(f"Created section '{title}' with image '{img.title if img else 'None'}'")
            
        pd_page.save_revision().publish()
        print("Successfully updated all property details house sections in the database!")
    except Exception as e:
        print(f"Error updating house sections: {e}")

if __name__ == "__main__":
    update_house_sections()
