import re

with open('backend/extracted_svgs.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's search for "Beach/Parasol" or "beach" and print the full SVG definition
matches = list(re.finditer(r'Category:\s*Beach/Parasol.*?File:.*?\n=+\n(<svg[\s\S]*?</svg>)', content))
if matches:
    with open('backend/beach_svg_extracted.txt', 'w', encoding='utf-8') as out:
        out.write(matches[0].group(1))
    print("Successfully wrote beach SVG to backend/beach_svg_extracted.txt")
else:
    print("No matches found")
