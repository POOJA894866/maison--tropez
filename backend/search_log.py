import re
import os

log_path = r"C:\Users\Admin\.gemini\antigravity\brain\158af7bb-1e13-4ee7-afe1-403b6ebe4b5c\.system_generated\logs\overview.txt"
content = open(log_path, encoding='utf-8', errors='ignore').read()

# Let's search for "TargetFile" or similar that points to src/app/page.js and find the first large code snippet
# Or let's search for "import HeroSection" which is typical for the page.js file.
matches = [m.start() for m in re.finditer(r'import HeroSection', content)]
print(f"import HeroSection matches: {len(matches)}")

for i, pos in enumerate(matches):
    print(f"\n=================== MATCH {i} AT {pos} ===================")
    print(content[pos:pos+4000])
