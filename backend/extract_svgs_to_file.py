import os
import re

brain_dir = r"C:\Users\Admin\.gemini\antigravity\brain"
output_file = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\extracted_svgs.txt"

print("Extracting full SVGs to a file...")

# We will search for all <svg ... </svg> blocks and dump any that might correspond to our 4 icons
found_svgs = []

keywords = ["bag", "wine", "beach", "sail", "parasol", "yacht", "market"]

for root, dirs, files in os.walk(brain_dir):
    for f in files:
        if f.endswith('.txt') or f.endswith('.md') or f.endswith('.json'):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                    content = file.read()
                    if '<svg' in content:
                        # Find all SVG blocks
                        # Use a lazy match for <svg ... </svg>
                        matches = re.finditer(r'<svg[\s\S]*?</svg>', content)
                        for match in matches:
                            svg_text = match.group(0)
                            svg_text_clean = svg_text.replace('\\n', '\n').replace('\\"', '"').replace('\\\\', '\\')
                            svg_lower = svg_text_clean.lower()
                            
                            # Categorize
                            category = None
                            if 'bag' in svg_lower or 'shopping' in svg_lower:
                                category = "Shopping/Bag"
                            elif 'wine' in svg_lower or 'glass' in svg_lower or 'goblet' in svg_lower:
                                category = "Wine/Glass"
                            elif 'beach' in svg_lower or 'parasol' in svg_lower or 'sun' in svg_lower or 'umbrella' in svg_lower:
                                category = "Beach/Parasol"
                            elif 'sail' in svg_lower or 'boat' in svg_lower or 'yacht' in svg_lower:
                                category = "Sailboat"
                            
                            if category:
                                found_svgs.append((category, path, svg_text_clean))
            except Exception as e:
                pass

with open(output_file, 'w', encoding='utf-8') as out:
    out.write(f"Found {len(found_svgs)} matching SVGs:\n\n")
    for idx, (cat, p, svg) in enumerate(found_svgs):
        out.write("="*80 + "\n")
        out.write(f"SVG #{idx+1} | Category: {cat} | File: {os.path.basename(p)}\n")
        out.write("="*80 + "\n")
        out.write(svg + "\n\n")

print(f"Successfully wrote {len(found_svgs)} SVGs to {output_file}")
