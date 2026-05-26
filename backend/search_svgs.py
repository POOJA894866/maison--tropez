import os
import re

brain_dir = r"C:\Users\Admin\.gemini\antigravity\brain"
print("Scanning past conversation logs for shopping bag, wine glass, beach, sailboat SVGs...")

keywords = ["bag", "wine", "beach", "sail", "parasol", "yacht", "market"]

for root, dirs, files in os.walk(brain_dir):
    for f in files:
        if f.endswith('.txt') or f.endswith('.md') or f.endswith('.json'):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                    content = file.read()
                    # Check if it has SVG and one of the keywords
                    if '<svg' in content and any(kw in content.lower() for kw in keywords):
                        # Find all SVG blocks
                        svgs = re.findall(r'<svg[\s\S]*?</svg>', content)
                        for svg in svgs:
                            svg_lower = svg.lower()
                            if any(kw in svg_lower for kw in ["path", "polygon", "circle", "rect"]):
                                # Let's see if this is related to one of the 4 icons
                                if 'bag' in svg_lower or 'shopping' in svg_lower:
                                    print(f"\n--- Shopping/Bag SVG found in {os.path.basename(path)} ---")
                                    print(svg[:500])
                                elif 'wine' in svg_lower or 'glass' in svg_lower or 'goblet' in svg_lower:
                                    print(f"\n--- Wine/Glass SVG found in {os.path.basename(path)} ---")
                                    print(svg[:500])
                                elif 'beach' in svg_lower or 'parasol' in svg_lower or 'sun' in svg_lower or 'umbrella' in svg_lower:
                                    print(f"\n--- Beach/Parasol SVG found in {os.path.basename(path)} ---")
                                    print(svg[:500])
                                elif 'sail' in svg_lower or 'boat' in svg_lower or 'yacht' in svg_lower:
                                    print(f"\n--- Sailboat SVG found in {os.path.basename(path)} ---")
                                    print(svg[:500])
            except Exception as e:
                pass
