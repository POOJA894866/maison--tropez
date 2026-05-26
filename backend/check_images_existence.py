import os

img1_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779445451225.png"
img2_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779448871947.png"

print("Image 1 exists:", os.path.exists(img1_path))
print("Image 2 exists:", os.path.exists(img2_path))

try:
    from PIL import Image
    im1 = Image.open(img1_path)
    im2 = Image.open(img2_path)
    print("Image 1 Size:", im1.size, "Mode:", im1.mode)
    print("Image 2 Size:", im2.size, "Mode:", im2.mode)
except Exception as e:
    print("Error opening images:", e)
