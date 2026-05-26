import os
import shutil

media_dir = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\media\original_images"
artifact_dir = r"C:\Users\Admin\.gemini\antigravity\brain\d3e375ef-c2aa-4260-961d-21c04d4d4d30"

image_files = [
    "unnamed.jpg",
    "unnamed_1.jpg",
    "unnamed_8.jpg",
    "unnamed_10.jpg",
    "unnamed_11.jpg",
    "unnamed_12.jpg",
    "unnamed_13.jpg",
    "ouside12.webp",
    "outside10.avif",
    "outside4.avif",
    "outside3.avif",
]

copied_images = []
for filename in image_files:
    src_path = os.path.join(media_dir, filename)
    if os.path.exists(src_path):
        dest_path = os.path.join(artifact_dir, filename)
        shutil.copy2(src_path, dest_path)
        copied_images.append(filename)
        print(f"Copied {filename} to artifacts")
    else:
        print(f"File not found: {filename}")

# Write a markdown gallery file
gallery_content = "# Visual Image Gallery\n\nScroll through these images to find the teak wood sofa set:\n\n"
gallery_content += "````carousel\n"
for idx, name in enumerate(copied_images):
    if idx > 0:
        gallery_content += "<!-- slide -->\n"
    gallery_content += f"![{name}](file:///C:/Users/Admin/.gemini/antigravity/brain/d3e375ef-c2aa-4260-961d-21c04d4d4d30/{name})\n"
gallery_content += "````\n"

gallery_path = os.path.join(artifact_dir, "image_gallery.md")
with open(gallery_path, "w", encoding="utf-8") as f:
    f.write(gallery_content)
print("Gallery markdown generated!")
