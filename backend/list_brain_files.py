import os

dir_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3"
for root, dirs, files in os.walk(dir_path):
    for f in files:
        full_path = os.path.join(root, f)
        print(f"File: {os.path.relpath(full_path, dir_path)} (Size: {os.path.getsize(full_path)} bytes)")
