import os
import time

path = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\media\original_images"
files = [os.path.join(path, f) for f in os.listdir(path)]
files.sort(key=lambda x: os.path.getmtime(x), reverse=True)

print("Recently modified files:")
for f in files[:15]:
    mtime = time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(os.path.getmtime(f)))
    print(f"File: {os.path.basename(f)} | Modified: {mtime} | Size: {os.path.getsize(f)} bytes")
