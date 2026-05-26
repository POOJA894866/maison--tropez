import os

parent_dir = r"C:\Users\Admin\.gemini"
print("Scanning .gemini parent folder for any logs or conversation histories...")
for root, dirs, files in os.walk(parent_dir):
    for f in files:
        if f.endswith('.txt') or f.endswith('.md') or f.endswith('.json'):
            path = os.path.join(root, f)
            if 'clock' in f or 'svg' in f or os.path.getsize(path) > 1000:
                # print first line
                try:
                    with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                        first_line = file.readline().strip()
                        if 'clock' in first_line or 'svg' in first_line or 'M16' in first_line:
                            print(f"File: {os.path.relpath(path, parent_dir)} - {first_line[:100]}")
                except:
                    pass
