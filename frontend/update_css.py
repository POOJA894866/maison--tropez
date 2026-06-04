import os
import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Using regex to replace the blocks to avoid newline mismatches
content = re.sub(
    r'\.hc-photo-grid\s*\{[^}]*\}',
    '''.hc-photo-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, clamp(160px, 20vw, 260px));
    gap: 16px;
    width: 100%;
    max-width: var(--container-max);
    margin: 0 auto;
    padding: 0 var(--section-padding-x);
}''',
    content,
    count=1
)

content = re.sub(
    r'\.hc-photo-cell\s*\{[^}]*\}',
    '''.hc-photo-cell {
    background-color: #ddd9d0;
    position: relative;
    border-radius: 12px;
    overflow: hidden;
}''',
    content,
    count=1
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated globals.css with Regex")
