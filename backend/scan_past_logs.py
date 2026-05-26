import os

brain_dir = r"C:\Users\Admin\.gemini\antigravity\brain"

print("Scanning past conversation logs...")
found = False
for root, dirs, files in os.walk(brain_dir):
    for f in files:
        if f.endswith('.txt') or f.endswith('.md') or f.endswith('.json'):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                    content = file.read()
                    if 'this is for clock' in content or 'M16 5V16H23' in content or 'sparkle' in content:
                        print(f"=== FOUND IN: {os.path.relpath(path, brain_dir)} (Size: {os.path.getsize(path)} bytes) ===")
                        # Print some surrounding lines around the SVG or print the whole content if small
                        lines = content.split('\n')
                        for idx, line in enumerate(lines):
                            if 'this is for clock' in line or 'M16 5V16H23' in line or 'sparkle' in line or 'svg' in line.lower():
                                start = max(0, idx - 10)
                                end = min(len(lines), idx + 40)
                                print(f"Lines {start}-{end}:")
                                print('\n'.join(lines[start:end]))
                                print("-" * 40)
                        found = True
            except Exception as e:
                print(f"Error reading {path}: {e}")

if not found:
    print("No past logs contained 'this is for clock' or the SVG path.")
