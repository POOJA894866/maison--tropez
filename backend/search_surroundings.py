import os

file_path = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\SurroundingsContent.jsx"
lines = open(file_path, encoding='utf-8', errors='ignore').read().split('\n')
for idx, line in enumerate(lines):
    if any(x in line for x in ['5000', 'Opportunities', '100', '8']):
        print(f"Line {idx+1}: {line}")
