import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage
from wagtail.images.models import Image

def seed_support_section():
    try:
        pd_page = PropertyDetailsPage.objects.get(slug='property-details')
        
        pd_page.support_heading = "During Your Stay"
        pd_page.support_subheading = "We are here to support you, without ever being intrusive."
        pd_page.support_label = "Phone"
        pd_page.support_name = "Nichola Anders"
        pd_page.support_phone = "+33609065188"
        pd_page.support_note = "* WhatsApp is usually the quickest way to reach us."
        
        # Look for the wooden outdoor furniture set image
        # Let's search for titles containing "sofa", "furniture", "outdoor", "outside"
        img = Image.objects.filter(title__icontains="sofa").first()
        if not img:
            img = Image.objects.filter(title__icontains="furniture").first()
        if not img:
            # Let's check some generic beautiful outdoor ones
            img = Image.objects.filter(title__icontains="outside4").first()
        if not img:
            img = Image.objects.filter(title__icontains="outside").first()
            
        pd_page.support_image = img
        pd_page.save_revision().publish()
        
        print("Successfully seeded During Your Stay support section!")
        print(f"Image selected: {img.title if img else 'None'}")
    except Exception as e:
        print(f"Error seeding support section: {e}")

if __name__ == "__main__":
    seed_support_section()
