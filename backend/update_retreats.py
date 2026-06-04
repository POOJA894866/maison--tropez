import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend\home\models.py"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Add RetreatsSlide Orderable
retreats_slide_model = '''
class RetreatsSlide(Orderable):
    page = ParentalKey(HomePage, on_delete=models.CASCADE, related_name='retreats_slides')
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    heading = models.CharField(max_length=255, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    caption_title = models.CharField(max_length=200, blank=True, null=True)
    caption_desc = models.TextField(blank=True, null=True)

    panels = [
        FieldPanel('image'),
        FieldPanel('heading'),
        FieldPanel('description'),
        FieldPanel('caption_title'),
        FieldPanel('caption_desc'),
    ]
    api_fields = [
        APIField('image', serializer=ImageRenditionField('original')),
        APIField('heading'),
        APIField('description'),
        APIField('caption_title'),
        APIField('caption_desc'),
    ]
'''

# Insert before class HomePage(Page):
content = content.replace("class HomePage(Page):", retreats_slide_model + "\nclass HomePage(Page):")

# In HomePage.content_panels, inside Retreats & Gatherings Section
content = content.replace("FieldPanel('rg_image_caption_desc'),", "FieldPanel('rg_image_caption_desc'),\n            InlinePanel('retreats_slides', label=\"Additional Slides\"),")

# In HomePage.api_fields, add APIField('retreats_slides')
content = content.replace("APIField('rg_image_caption_desc'),", "APIField('rg_image_caption_desc'),\n        APIField('retreats_slides'),")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated models.py")
