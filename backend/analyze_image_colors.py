import os
import shutil

src1 = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779445451225.png"
src2 = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779448871947.png"

# Since artifacts are saved in the appDataDir/artifacts or brain folder, let's see.
# Let's copy them to a specific folder or look at their colors using python.
from PIL import Image

def analyze_image(path, name):
    im = Image.open(path)
    print(f"=== {name} Analysis ===")
    print(f"Dimensions: {im.size}")
    # Let's get the most common colors (palette)
    # We can resize to 100x100 to speed up
    small_im = im.resize((100, 100)).convert('RGB')
    colors = small_im.getcolors(10000)
    # Sort by frequency
    colors.sort(key=lambda x: x[0], reverse=True)
    print("Dominant colors (count, RGB):")
    for count, color in colors[:10]:
        # Convert RGB to Hex
        hex_color = '#{:02x}{:02x}{:02x}'.format(*color)
        print(f"  - {hex_color}: {count} pixels")

analyze_image(src1, "Reference Image")
analyze_image(src2, "Output Image")
