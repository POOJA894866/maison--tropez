import os
import django
from django.core.files import File
from pathlib import Path

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import ExploreVillaPage, VillaSectionItem, VillaSectionThumbnail
from wagtail.images.models import Image

def get_or_upload_image(image_path):
    path = Path(image_path)
    if not path.exists():
        print(f"File not found: {image_path}")
        return None
    filename = path.name
    existing = Image.objects.filter(title=filename).first()
    if existing:
        return existing
    with open(path, 'rb') as f:
        image = Image(title=filename, file=File(f, name=filename))
        image.save()
    return image

def seed():
    images_dir = Path(r'C:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\public\images')
    p = ExploreVillaPage.objects.filter(slug='explore-villa').first()
    if not p:
        print("Creating Explore Villa Page...")
        home = Page.objects.get(id=3)
        p = ExploreVillaPage(
            title="Explore Villa",
            slug="explore-villa",
            hero_label="Explore the Villa",
            hero_title="Step Inside Your Private Escape",
            hero_description="Discover every corner of Maison Tropez, from the airy living spaces to the lush private grounds."
        )
        home.add_child(instance=p)
    
    # p.hero_image = get_or_upload_image(images_dir / 'front.png')
    # p.save_revision().publish()

    # Clear existing sections
    # VillaSectionItem.objects.filter(page=p).delete()

    sections_data = [
        {
            'title': 'Living Room',
            'desc': 'The living room is designed to be the heart of the home: an inviting space to relax, connect, and entertain. With open layouts, warm textures, and abundant natural light, it effortlessly brings people together while offering the perfect setting for quiet moments and lively conversations alike.',
            'main': 'living1.avif',
            'thumbs': ['living2.avif' if (images_dir / 'living2.avif').exists() else 'dis5.png']
        },
        {
            'title': 'Kitchen',
            'desc': "Our spacious kitchen is a haven for those who love to cook and gather. Modern appliances and high-end finishes blend seamlessly with rustic touches, creating a warm and functional space. Whether you're preparing a quick breakfast or a multi-course dinner, you'll find everything you need right at your fingertips.",
            'main': 'dis1.png',
            'thumbs': ['dis7.png']
        },
        {
            'title': 'Bedrooms',
            'desc': 'With four thoughtfully designed bedrooms, the villa offers comfort and privacy for every guest. Each room is crafted with calming tones and soft textures, creating a peaceful escape.',
            'main': 'pic1.png',
            'thumbs': ['pic6.png']
        },
        {
            'title': 'Bathrooms',
            'desc': 'Each bathroom is designed to bring a sense of calm and clarity to your everyday routine. With clean finishes and modern fixtures, these spaces offer both function and indulgence.',
            'main': 'dis2.png',
            'thumbs': ['dis8.png']
        },
        {
            'title': 'Exterior',
            'desc': 'Experience the serenity of the outdoors in our private gardens and terraces. Surrounded by ancient oaks and lush greenery, it is the perfect place for morning coffee or evening gatherings.',
            'main': 'outpic.png',
            'thumbs': ['dis4.png']
        },
        {
            'title': 'Pool',
            'desc': 'Our heated pool is the centerpiece of the outdoor experience. Whether you are swimming laps or lounging by the water, it offers a refreshing escape with beautiful views.',
            'main': 'poolpic.png',
            'thumbs': ['dis9.png']
        }
    ]

    for i, data in enumerate(sections_data):
        main_img = get_or_upload_image(images_dir / data['main'])
        item = VillaSectionItem.objects.create(
            page=p,
            title=data['title'],
            description=data['desc'],
            main_image=main_img,
            reverse_layout=(i % 2 == 1)
        )
        for t in data['thumbs']:
            t_img = get_or_upload_image(images_dir / t)
            if t_img:
                VillaSectionThumbnail.objects.create(section=item, image=t_img)
        print(f"Seeded section: {data['title']}")

    # Add experience images
    exp_files = ['ouside12.original.png', 'outside10.original.png', 'outside3.original.png']
    for filename in exp_files:
        img_obj = Image.objects.filter(title=filename).first()
        if not img_obj:
            # Try to find by base name if original suffix is missing or different
            base_name = filename.split('.')[0]
            img_obj = Image.objects.filter(title__startswith=base_name).first()
        
        if img_obj:
            from home.models import ExploreVillaExperienceImage
            ExploreVillaExperienceImage.objects.create(page=p, image=img_obj)
            print(f"Added experience image: {img_obj.title}")

    p.save_revision().publish()
    print("Explore Villa Page seeding complete!")

if __name__ == "__main__":
    seed()
