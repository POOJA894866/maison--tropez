import os

models_path = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\home\models.py"
content = open(models_path, encoding='utf-8', errors='ignore').read()

lines = content.split('\n')
for idx, line in enumerate(lines):
    if 'home_comforts_images' in line or 'HomeComforts' in line:
        print(f"Line {idx+1}: {line}")
