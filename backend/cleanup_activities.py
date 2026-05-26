import os
import django

# Setup Django
import sys
sys.path.append('c:\\Users\\Admin\\OneDrive\\Desktop\\Maison tropez\\backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings')
django.setup()

from home.models import SurroundingsPage

def cleanup_duplicates():
    page = SurroundingsPage.objects.live().first()
    if not page:
        print("Page not found")
        return
    
    # Get all activities
    activities = page.activities.all()
    print(f"Initial count: {activities.count()}")
    
    seen_titles = set()
    to_delete = []
    
    # We want to keep the one that is NOT at the top if possible
    # But for now, let's just keep the last one found (usually bottom)
    for act in reversed(list(activities)):
        if act.title in seen_titles:
            to_delete.append(act)
        else:
            seen_titles.add(act.title)
    
    for act in to_delete:
        print(f"Deleting duplicate: {act.title}")
        act.delete()
    
    print(f"Final count: {page.activities.count()}")

if __name__ == "__main__":
    cleanup_duplicates()
