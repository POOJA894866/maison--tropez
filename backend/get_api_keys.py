import urllib.request
import json

url = "http://127.0.0.1:8000/api/v2/pages/?type=home.SurroundingsPage&fields=*"
try:
    with urllib.request.urlopen(url) as response:
        data = json.loads(response.read().decode())
        if data['items']:
            print("--- KEYS FOUND ---")
            print(list(data['items'][0].keys()))
            if 'places' in data['items'][0]:
                print(f"Places found! Count: {len(data['items'][0]['places'])}")
            else:
                for key in data['items'][0].keys():
                    if 'place' in key.lower():
                        print(f"MATCH: {key}")
        else:
            print("No pages found")
except Exception as e:
    print(f"Error: {e}")
