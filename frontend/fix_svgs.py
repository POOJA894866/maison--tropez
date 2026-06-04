import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\SurroundingsContent.jsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace fill and stroke for SVGs
content = content.replace('fill="#5D765D"', 'fill="#1a1a1a"')
content = content.replace('stroke="#5D765D"', 'stroke="#1a1a1a"')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated SVGs to black.")
