import os
import re

brain_dir = r"C:\Users\Admin\.gemini\antigravity\brain"

print("Scanning for the exact SVG definitions in all past logs...")

svg_contents = {}

for root, dirs, files in os.walk(brain_dir):
    for f in files:
        if f.endswith('.txt') or f.endswith('.md'):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                    content = file.read()
                    if 'this is for clock' in content or 'M16 5V16H23' in content:
                        print(f"\nFound match in: {os.path.relpath(path, brain_dir)}")
                        
                        # Let's extract the SVG blocks
                        # We can find all occurrences of <svg ... </svg>
                        matches = re.findall(r'<svg[\s\S]*?</svg>', content)
                        for idx, match in enumerate(matches):
                            # Clean up the match to see if it is clock, sparkle, key, or home heart
                            match_clean = match.replace('\\n', '\n').replace('\\"', '"').replace('\\\\', '\\')
                            if 'M16 5V16H23' in match_clean or 'clock' in match_clean:
                                print(f"--- SVG {idx} (Clock candidate) ---")
                                print(match_clean)
                            elif 'sparkle' in match_clean or 'sparkles' in match_clean or '14.8348' in match_clean or '29.2072' in match_clean:
                                print(f"--- SVG {idx} (Sparkle candidate) ---")
                                print(match_clean)
                            elif 'key' in match_clean or '30.9329' in match_clean or '13.3486' in match_clean:
                                print(f"--- SVG {idx} (Key candidate) ---")
                                print(match_clean)
                            elif 'heart' in match_clean or 'home' in match_clean or '23.8698' in match_clean:
                                print(f"--- SVG {idx} (Home Heart candidate) ---")
                                print(match_clean)
                            else:
                                # Just print the first 100 chars to identify
                                print(f"--- SVG {idx} (Other candidate) ---")
                                print(match_clean[:200])
            except Exception as e:
                pass
