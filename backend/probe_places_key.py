import os
import django
import json

# Setup Django
import sys
sys.path.append('c:\\Users\\Admin\\OneDrive\\Desktop\\Maison tropez\\backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings')
django.setup()

from home.models import SurroundingsPage
from wagtail.api.v2.serializers import get_serializer_class

def probe_data():
    page = SurroundingsPage.objects.live().first()
    if not page:
        print("Page not found")
        return
    
    # Simulate API response
    from rest_framework.request import Request
    from rest_framework.test import APIRequestFactory
    
    factory = APIRequestFactory()
    request = factory.get('/')
    
    # Fields to include
    fields = ['*']
    
    serializer_class = get_serializer_class(SurroundingsPage, fields, is_preview=False)
    serializer = serializer_class(page, context={'request': request})
    
    data = serializer.data
    print("--- API DATA KEYS ---")
    print(list(data.keys()))
    
    if 'places' in data:
        print(f"Places found under 'places' key. Count: {len(data['places'])}")
        # Print first place to see structure
        if len(data['places']) > 0:
            print(f"First place sample: {json.dumps(data['places'][0], indent=2)}")
    else:
        # Look for anything resembling places
        for key in data.keys():
            if 'place' in key.lower():
                print(f"POTENTIAL MATCH: Found key '{key}'")
                print(f"Sample data for '{key}': {json.dumps(data[key], indent=2)}")

if __name__ == "__main__":
    probe_data()
