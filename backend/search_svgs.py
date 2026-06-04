filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")
for i, line in enumerate(lines):
    if 'footer-body-inner' in line:
        print(f"Line {i+1}: {line.strip()}")
        # print the next 10 lines
        for j in range(i+1, min(len(lines), i+12)):
            print(f"  Line {j+1}: {lines[j].strip()}")
