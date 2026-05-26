import os
import django
import sys

sys.path.append(r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage
from wagtail.images.models import Image

def set_image(image_id):
    try:
        page = PropertyDetailsPage.objects.get(slug='property-details')
        img = Image.objects.get(id=image_id)
        page.support_image = img
        page.save_revision().publish()
        print(f"Successfully set support_image to ID: {image_id} (Title: {img.title})")
    except Exception as e:
        print(f"Error setting image: {e}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        set_image(int(sys.argv[1]))
    else:
        print("Please provide an image ID.")
