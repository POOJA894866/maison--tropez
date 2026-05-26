import os

search_dir = r"C:\Users\Admin\.gemini"
term = "14.8348"

print(f"Searching for '{term}' in all files under {search_dir}...")
found = False

for root, dirs, files in os.walk(search_dir):
    for f in files:
        path = os.path.join(root, f)
        try:
            with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                if term in file.read():
                    print(f"MATCH FOUND: {os.path.relpath(path, search_dir)}")
                    found = True
        except:
            pass

if not found:
    print("No matches found for the specific float.")
