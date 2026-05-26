import os
import sys

css_path = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
content = open(css_path, encoding='utf-8', errors='ignore').read()

pos = content.find(".hero-stats")
if pos != -1:
    sys.stdout.reconfigure(encoding='utf-8')
    print(content[pos:pos+1500])
else:
    print(".hero-stats not found!")
