import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from wagtail.models import Page
from wagtail.images.models import Image
from home.models import SurroundingsPage, SurroundingsPlace, SurroundingsPlaceThumbnail

def publish_images():
    page = SurroundingsPage.objects.first()
    if not page:
        print("Page not found")
        return
        
    print(f"Publishing surroundings images for page: {page.title}")
    
    # 1. Fondation Carmignac
    carmignac = SurroundingsPlace.objects.filter(page=page, title__icontains="Carmignac").first()
    if carmignac:
        carmignac.main_image = Image.objects.filter(title="background-mobile").first()
        carmignac.save()
        carmignac.thumbnails.all().delete()
        
        t1 = Image.objects.filter(title="DRONE_TEST_web2").first()
        t2 = Image.objects.filter(title="Bassin_Photo_Laurent_Lecat").first()
        if t1:
            SurroundingsPlaceThumbnail.objects.create(place=carmignac, image=t1)
        if t2:
            SurroundingsPlaceThumbnail.objects.create(place=carmignac, image=t2)
        print("Updated Carmignac images")

    # 2. Monastère
    monastere = SurroundingsPlace.objects.filter(page=page, title__icontains="La Verne").first()
    if monastere:
        monastere.main_image = Image.objects.filter(title__icontains="Vue aerienne").first()
        monastere.save()
        monastere.thumbnails.all().delete()
        
        t1 = Image.objects.filter(title="caption").first()
        t2 = Image.objects.filter(title="images").first()
        if t1:
            SurroundingsPlaceThumbnail.objects.create(place=monastere, image=t1)
        if t2:
            SurroundingsPlaceThumbnail.objects.create(place=monastere, image=t2)
        print("Updated Monastere images")

    # 3. Commanderie De Peyrassol
    peyrassol = SurroundingsPlace.objects.filter(page=page, title__icontains="Peyrassol").first()
    if peyrassol:
        peyrassol.main_image = Image.objects.filter(title="Commanderie de Peyrassol").first()
        peyrassol.save()
        peyrassol.thumbnails.all().delete()
        
        t1 = Image.objects.filter(title="Commanderie De Peyrassol2").first()
        t2 = Image.objects.filter(title="Commanderie De Peyrassol3").first()
        if t1:
            SurroundingsPlaceThumbnail.objects.create(place=peyrassol, image=t1)
        if t2:
            SurroundingsPlaceThumbnail.objects.create(place=peyrassol, image=t2)
        print("Updated Peyrassol images")

    # Save and publish revision
    revision = page.save_revision()
    revision.publish()
    print("Page published successfully!")

if __name__ == "__main__":
    publish_images()
