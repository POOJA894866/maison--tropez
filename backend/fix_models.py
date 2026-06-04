import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\home\models.py"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("ParentalKey(HomePage,", "ParentalKey('HomePage',")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Fixed models.py")
