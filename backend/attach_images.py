import os
import django
from django.core.files import File
from pathlib import Path

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from wagtail.images.models import Image
from home.models import HomePage, HomePageGalleryImage, HomeComfortsImage

def get_or_upload_image(image_path):
    path = Path(image_path)
    if not path.exists():
        print(f"File not found: {image_path}")
        return None
    
    filename = path.name
    # Check if image already exists in Wagtail
    existing = Image.objects.filter(title=filename).first()
    if existing:
        return existing
    
    print(f"Uploading {filename}...")
    with open(path, 'rb') as f:
        image = Image(
            title=filename,
            file=File(f, name=filename)
        )
        image.save()
    return image

def run():
    images_dir = Path(r'C:\Users\Admin\Desktop\my-site\frontend\public\images')
    if not images_dir.exists():
        print(f"Images directory not found: {images_dir}")
        return

    home_page = HomePage.objects.first()
    if not home_page:
        print("Home Page not found!")
        return

    # Mapping based on filenames found in directory
    mapping = {
        'hero_image': 'front.png',
        'ps_image_left': 'dis1.png',
        'ps_image_right': 'dis2.png',
        'ra_image': 'living1.avif',
        'rg_image': 'ret1.png',
        'olp_outdoor_image': 'outpic.png',
        'olp_pool_image': 'poolpic.png',
        'sur_image_left': 'dis3.jpg',
        'sur_image_right': 'dis4.png',
        'oor_image': 'scoot.png',
        'pbp_image': 'bigpic.png',
    }

    print(f"Processing Home Page: {home_page.title}")

    for field, filename in mapping.items():
        img_path = images_dir / filename
        img_obj = get_or_upload_image(img_path)
        if img_obj:
            setattr(home_page, field, img_obj)
            print(f"Assigned {filename} to {field}")

    # Add some gallery images
    gallery_files = ['b1.jpg', 'b2.jpg', 'b3.jpg', 'dis5.png', 'dis6.png']
    # Clear existing if any
    home_page.gallery_images.all().delete()
    for filename in gallery_files:
        img_path = images_dir / filename
        img_obj = get_or_upload_image(img_path)
        if img_obj:
            HomePageGalleryImage.objects.create(page=home_page, image=img_obj)
            print(f"Added {filename} to Gallery")

    home_page.save_revision().publish()
    print("Maison Tropez Home Page updated and published!")

if __name__ == "__main__":
    run()
