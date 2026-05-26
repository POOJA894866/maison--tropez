import urllib.request
import json

url = "http://127.0.0.1:8000/api/v2/pages/?type=home.HomePage&fields=*"
try:
    response = urllib.request.urlopen(url)
    data = json.loads(response.read().decode('utf-8'))
    item = data['items'][0]
    
    print("HOME COMFORTS IMAGES FIELD IN API:")
    val = item.get('home_comforts_images')
    print("  Type:", type(val))
    print("  Value:", repr(val)[:500])
except Exception as e:
    print("Error:", e)
