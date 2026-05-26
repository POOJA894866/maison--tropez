import urllib.request
import json

try:
    url = "http://127.0.0.1:8000/api/v2/pages/?type=home.ActivitiesPage&fields=*"
    req = urllib.request.urlopen(url)
    res = req.read().decode('utf-8')
    data = json.loads(res)
    item = data['items'][0]
    print("=== API Keys ===")
    for key in item.keys():
        print(f"Key: {key}")
    print("\n=== API Values ===")
    print("hero_title:", item.get('hero_title'))
    print("hero_description:", item.get('hero_description'))
    print("hero_image:", item.get('hero_image'))
    print("intro_heading:", item.get('intro_heading'))
    print("intro_description:", item.get('intro_description'))
except Exception as e:
    print("Error:", e)
