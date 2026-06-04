import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, HomeComfortsImage
from wagtail.images.models import Image

def update_home_comforts():
    try:
        home = HomePage.objects.live().first()
        if not home:
            print('Home page not found')
            return

        print('Updating Home Comforts fields...')
        home.hc_label = 'Home Comforts'
        home.hc_top_heading = 'Everything you need, without compromise'
        home.hc_top_description = 'A fully equipped kitchen, cool interiors in summer, warmth in winter, and spaces that feel like home from the moment you arrive.'
        home.hc_top_button = 'Learn More'
        
        home.hc_bottom_heading = 'Thoughtfully designed so you can switch off'
        home.hc_bottom_description = 'Fast wifi when you need it, quiet when you don\'t. Air conditioning, fireplace, outdoor dining, and every detail in place so your stay feels effortless.'
        
        # We can try to attach some images to home_comforts_images if there are any default images in Wagtail
        # For now, let's clear existing and add 4 placeholders if we find any images, or just let it use defaults
        
        home.save_revision().publish()
        print('Successfully updated Home Comforts section in Wagtail!')
    except Exception as e:
        print(f'Error: {e}')

if __name__ == '__main__':
    update_home_comforts()
