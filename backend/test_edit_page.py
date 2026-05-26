import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import ActivitiesPage

try:
    page = ActivitiesPage.objects.get(id=4)
    print("Page fetched successfully:", page)
    print("Activities count:", page.activities.count())
    for act in page.activities.all():
        print(f"- Activity: {act.title}, main_image: {act.main_image}, side_1: {act.side_image_1}, side_2: {act.side_image_2}")
except Exception as e:
    import traceback
    traceback.print_exc()
