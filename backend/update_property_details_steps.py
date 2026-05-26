import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from home.models import PropertyDetailsPage, PropertyDetailsStep

def update_steps():
    try:
        pd_page = PropertyDetailsPage.objects.get(slug='property-details')
        # Clear existing steps to replace them exactly
        PropertyDetailsStep.objects.filter(page=pd_page).delete()
        
        steps = [
            ("Arrival", "Enter the gate code and allow the gates to open fully"),
            ("Drive", "Drive up towards the house and park in the main area"),
            ("Key Safe", "Locate the key safe beside the entrance"),
            ("Entry", "Enter the code and turn gently to open"),
            ("Welcome", "You're in, take a breath and enjoy the space")
        ]
        
        for title, desc in steps:
            PropertyDetailsStep.objects.create(
                page=pd_page,
                title=title,
                description=desc
            )
            
        pd_page.save_revision().publish()
        print("Successfully updated all property details steps in the database!")
    except Exception as e:
        print(f"Error updating steps: {e}")

if __name__ == "__main__":
    update_steps()
