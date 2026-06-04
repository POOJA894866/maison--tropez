import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, HomeComfortsImage
from wagtail.images.models import Image

def link_hc_images():
    try:
        home = HomePage.objects.live().first()
        if not home:
            print('Home page not found')
            return

        # Clear existing
        HomeComfortsImage.objects.filter(page=home).delete()

        image_titles = ['dis1.png', 'dis2.png', 'dis3.jpg', 'dis4.png', 'dis5.png', 'dis6.png', 'dis7.png', 'dis8.png']
        
        for idx, title in enumerate(image_titles):
            img = Image.objects.filter(title__icontains=title.split('.')[0]).first()
            if img:
                HomeComfortsImage.objects.create(
                    page=home,
                    image=img,
                    sort_order=idx
                )
                print(f'Added {title}')
            else:
                print(f'Warning: Image {title} not found in Wagtail.')
        
        home.save_revision().publish()
        print('Successfully linked 8 images to Home Comforts section in Wagtail!')
    except Exception as e:
        print(f'Error: {e}')

if __name__ == '__main__':
    link_hc_images()
