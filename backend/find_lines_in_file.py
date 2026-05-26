import os

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")
matches = []
for idx, line in enumerate(lines):
    if "footer" in line.lower() or "site-footer" in line.lower() or "newsletter" in line.lower():
        matches.append((idx + 1, line.strip()))

print(f"Found {len(matches)} matches:")
for num, content in matches[:100]:
    ascii_content = content.encode('ascii', 'ignore').decode('ascii')
    print(f"Line {num:4}: {ascii_content}")
