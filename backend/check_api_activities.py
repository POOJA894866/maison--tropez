import urllib.request
import json

try:
    url = "http://127.0.0.1:8000/api/v2/pages/?type=home.ActivitiesPage&fields=*"
    req = urllib.request.urlopen(url)
    res = req.read().decode('utf-8')
    data = json.loads(res)
    item = data['items'][0]
    print("=== API Activities list ===")
    for act in item.get('activities', []):
        print(f"Title: {act.get('title')}")
        print(f"  Subtitle: {act.get('subtitle')}")
        print(f"  Description: {act.get('description')}")
        print("-" * 40)
except Exception as e:
    print("Error:", e)
