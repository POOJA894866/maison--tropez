import os
import time

workspace = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez"
now = time.time()
one_hour_ago = now - 3600 * 2  # 2 hours ago

recent_files = []
for root, dirs, files in os.walk(workspace):
    # Skip standard build/git directories to keep it fast
    if any(x in root for x in ['.git', 'node_modules', '.next', '__pycache__', 'venv']):
        continue
    for f in files:
        full_path = os.path.join(root, f)
        try:
            mtime = os.path.getmtime(full_path)
            if mtime > one_hour_ago:
                recent_files.append((full_path, mtime, os.path.getsize(full_path)))
        except:
            pass

recent_files.sort(key=lambda x: x[1], reverse=True)
print(f"Total modified files in the last 2 hours: {len(recent_files)}")
for path, mtime, size in recent_files[:25]:
    rel_path = os.path.relpath(path, workspace)
    mtime_str = time.strftime('%H:%M:%S', time.localtime(mtime))
    print(f"File: {rel_path:60} | Time: {mtime_str} | Size: {size:10} bytes")
