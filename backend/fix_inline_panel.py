import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\home\models.py"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the wrong inline panel location
old_str = '''            FieldPanel('rg_image_caption_desc'),
            InlinePanel('retreats_slides', label="Additional Slides"),
        ], heading="Retreats & Gatherings Section"),'''
        
new_str = '''            FieldPanel('rg_image_caption_desc'),
        ], heading="Retreats & Gatherings Section"),
        InlinePanel('retreats_slides', label="Additional Slides for Retreats & Gatherings"),'''

content = content.replace(old_str, new_str)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Fixed InlinePanel location.")
