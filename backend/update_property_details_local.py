import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage
from wagtail.images.models import Image

def list_all_images():
    print("--- Listing All Images in Database ---")
    for img in Image.objects.all():
        print(f"ID: {img.id} | Title: {img.title} | File: {img.file}")
    print("--------------------------------------")

def seed_local_living():
    try:
        list_all_images()
        
        pd_page = PropertyDetailsPage.objects.get(slug='property-details')
        
        pd_page.local_heading = "Local Living"
        pd_page.local_subheading = "You are perfectly placed to experience the best of the Riviera."
        pd_page.local_bullets_left = (
            "Beach clubs and coastal restaurants just minutes away\n"
            "Local markets in Cogolin and Port Grimaud"
        )
        pd_page.local_bullets_right = (
            "Vineyards and wine tasting experiences nearby\n"
            "Saint-Tropez for dining, shopping and atmosphere"
        )
        
        # Match the 4 images from database
        # Image 1: Waiter running (local4)
        img1 = Image.objects.filter(title__icontains="local4").first()
        if not img1:
            img1 = Image.objects.filter(title__icontains="waiter").first()
            
        # Image 2: Street market at night (local3)
        img2 = Image.objects.filter(title__icontains="local3").first()
        if not img2:
            img2 = Image.objects.filter(title__icontains="market").first()
            
        # Image 3: Vineyards sunset (local2)
        img3 = Image.objects.filter(title__icontains="local2").first()
        if not img3:
            img3 = Image.objects.filter(title__icontains="vineyard").first()
            
        # Image 4: Port Grimaud canal (local1)
        img4 = Image.objects.filter(title__icontains="local1").first()
        if not img4:
            img4 = Image.objects.filter(title__icontains="canal").first()
            
        pd_page.local_image = img1
        pd_page.local_image_2 = img2
        pd_page.local_image_3 = img3
        pd_page.local_image_4 = img4
        
        pd_page.save_revision().publish()
        print("Successfully seeded Local Living section in Wagtail!")
        print(f"Image 1: {img1.title if img1 else 'None'}")
        print(f"Image 2: {img2.title if img2 else 'None'}")
        print(f"Image 3: {img3.title if img3 else 'None'}")
        print(f"Image 4: {img4.title if img4 else 'None'}")
    except Exception as e:
        print(f"Error seeding local living: {e}")

if __name__ == "__main__":
    seed_local_living()
