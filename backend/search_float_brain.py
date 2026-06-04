import os

brain_dir = r"C:\Users\Admin\.gemini\antigravity-ide\brain"
print("Scanning for 'out.html' in brain logs...")
for root, dirs, files in os.walk(brain_dir):
    for f in files:
        if f.endswith('.jsonl') or f.endswith('.txt'):
            path = os.path.join(root, f)
            try:
                content = open(path, encoding='utf-8', errors='ignore').read()
                if 'out.html' in content:
                    print(f"Found in: {path}")
                    # Print the lines containing it
                    for line in content.splitlines():
                        if 'out.html' in line:
                            print("  ", line[:300])
            except Exception as e:
                pass
