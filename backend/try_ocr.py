import os
import sys

img1_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\media__1779445451225.png"

try:
    import pytesseract
    from PIL import Image
    text = pytesseract.image_to_string(Image.open(img1_path))
    print("=== OCR TEXT ===")
    print(text)
except Exception as e:
    print("OCR failed:", e)
