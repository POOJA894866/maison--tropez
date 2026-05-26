import os
from PIL import Image

img1_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779445451225.png"
img2_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779448871947.png"

for name, path in [("Image 1", img1_path), ("Image 2", img2_path)]:
    if os.path.exists(path):
        img = Image.open(path)
        print(f"{name}: {img.format} | Size: {img.size} | Mode: {img.mode}")
        
        # Get dominant colors (downscale first to make it fast and find main colors)
        small_img = img.resize((50, 50))
        colors = small_img.getcolors(2500)
        if colors:
            sorted_colors = sorted(colors, key=lambda x: x[0], reverse=True)
            print("Prominent colors (count, RGB):")
            for count, rgb in sorted_colors[:15]:
                print(f"  - {count}: {rgb}")
    else:
        print(f"{name} does not exist at {path}")
