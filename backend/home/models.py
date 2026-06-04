from django.db import models
from modelcluster.fields import ParentalKey
from wagtail.models import Page, Orderable
from wagtail.admin.panels import FieldPanel, InlinePanel, MultiFieldPanel, TabbedInterface, ObjectList
from wagtail.api import APIField
from wagtail.snippets.models import register_snippet

from wagtail.images.api.fields import ImageRenditionField

class HomePageGalleryImage(Orderable):
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='gallery_images')
    image = models.ForeignKey(
        'wagtailimages.Image', on_delete=models.CASCADE, related_name='+'
    )
    caption = models.CharField(blank=True, max_length=250)

    panels = [
        FieldPanel('image'),
        FieldPanel('caption'),
    ]

    api_fields = [
        APIField('image', serializer=ImageRenditionField('original')),
        APIField('caption'),
    ]

class HomeComfortsImage(Orderable):
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='home_comforts_images')
    image = models.ForeignKey(
        'wagtailimages.Image', on_delete=models.CASCADE, related_name='+'
    )

    panels = [
        FieldPanel('image'),
    ]

    api_fields = [
        APIField('image', serializer=ImageRenditionField('original')),
    ]


class HomePageReview(Orderable):
    """A single guest review for the Reviews section."""
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='reviews')
    stars = models.IntegerField(default=5, help_text="Rating out of 5")
    text = models.TextField(help_text="Review text (shown in italic)")
    author_name = models.CharField(max_length=150, help_text="Guest name")
    author_title = models.CharField(max_length=150, blank=True, null=True, help_text="Guest title or location (optional)")
    author_image = models.ForeignKey(
        'wagtailimages.Image',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='+',
        help_text="Profile picture"
    )

    panels = [
        FieldPanel('stars'),
        FieldPanel('text'),
        FieldPanel('author_name'),
        FieldPanel('author_title'),
        FieldPanel('author_image'),
    ]

    api_fields = [
        APIField('stars'),
        APIField('text'),
        APIField('author_name'),
        APIField('author_title'),
        APIField('author_image', serializer=ImageRenditionField('original')),
    ]


class HomePageWhatHappensNextStep(Orderable):
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='whn_steps')
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    panels = [ FieldPanel('image'), FieldPanel('title'), FieldPanel('description') ]
    api_fields = [ APIField('image', serializer=ImageRenditionField('original')), APIField('title'), APIField('description') ]

class HomePageWhyBookBenefit(Orderable):
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='why_benefits')
    text = models.CharField(max_length=255)
    
    panels = [ FieldPanel('text') ]
    api_fields = [ APIField('text') ]

class HomePageConfidenceItem(Orderable):
    page = ParentalKey('home.HomePage', on_delete=models.CASCADE, related_name='bwc_items')
    text = models.CharField(max_length=255)
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    panels = [ FieldPanel('image'), FieldPanel('text') ]
    api_fields = [ APIField('image', serializer=ImageRenditionField('original')), APIField('text') ]


class HomePage(Page):
    """Home page model"""
    template = "home_page.html"

    # Hero section fields
    hero_title = models.CharField(max_length=255, blank=True, null=True, help_text="Main bold heading")
    hero_description = models.TextField(blank=True, null=True, help_text="Smaller descriptive paragraph")
    hero_fine_print = models.CharField(max_length=255, blank=True, null=True, help_text="Italicized fine print under buttons")
    hero_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Main square image on the right side"
    )

    # Private Setting section fields
    ps_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Private Setting",
        help_text="Small label above the heading (e.g. 'Private Setting')"
    )
    ps_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="A private setting, with the Riviera within easy reach",
        help_text="Large heading for the Private Setting section"
    )
    ps_description = models.TextField(
        blank=True, null=True,
        help_text="Descriptive paragraph in the Private Setting section"
    )
    ps_image_left = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Left image in the Private Setting section"
    )
    ps_image_right = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Right image in the Private Setting section"
    )

    # Rooms & Amenities section fields
    ra_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Rooms & Amenities",
        help_text="Small label above the heading (e.g. 'Rooms & Amenities')"
    )
    ra_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Space to breathe, designed for real living",
        help_text="Large heading for the Rooms & Amenities section"
    )
    ra_description = models.TextField(
        blank=True, null=True,
        help_text="Introductory paragraph under the heading"
    )
    ra_feature1_title = models.CharField(
        max_length=150, blank=True, null=True,
        default="Living spaces",
        help_text="First feature column title"
    )
    ra_feature1_desc = models.TextField(
        blank=True, null=True,
        help_text="First feature column description"
    )
    ra_feature2_title = models.CharField(
        max_length=150, blank=True, null=True,
        default="Bedrooms",
        help_text="Second feature column title"
    )
    ra_feature2_desc = models.TextField(
        blank=True, null=True,
        help_text="Second feature column description"
    )
    ra_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Large image on the left of the Rooms & Amenities section"
    )
    ra_button_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Discover",
        help_text="Text for the Discover button"
    )

    # Retreats & Gatherings section fields
    rg_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Retreats & Gatherings",
        help_text="Small label above the heading"
    )
    rg_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Host your vision in a setting made for it",
        help_text="Large heading for the Retreats & Gatherings section"
    )
    rg_description = models.TextField(
        blank=True, null=True,
        help_text="Descriptive paragraph under the heading"
    )
    rg_button1_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Inquire",
        help_text="Primary button label (e.g. 'Inquire')"
    )
    rg_button2_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Next",
        help_text="Secondary text link label (e.g. 'Next')"
    )
    rg_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Image on the right side of the Retreats & Gatherings section"
    )
    rg_image_caption_title = models.CharField(
        max_length=200, blank=True, null=True,
        default="Yoga and wellness retreats",
        help_text="Bold caption title below the image"
    )
    rg_image_caption_desc = models.TextField(
        blank=True, null=True,
        help_text="Short description below the image caption title"
    )

    # Home Comforts section fields
    hc_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Home Comforts",
        help_text="Small label above the top heading"
    )
    hc_top_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Everything you need, without compromise",
        help_text="Large heading for the top block"
    )
    hc_top_description = models.TextField(
        blank=True, null=True,
        help_text="Descriptive paragraph for the top block"
    )
    hc_top_button = models.CharField(
        max_length=80, blank=True, null=True,
        default="Learn more",
        help_text="Primary button label (e.g. 'Learn more')"
    )
    hc_bottom_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Thoughtfully designed so you can switch off",
        help_text="Large heading for the bottom block"
    )
    hc_bottom_description = models.TextField(
        blank=True, null=True,
        help_text="Descriptive paragraph for the bottom block"
    )

    # Outdoor Living & Pool section fields
    olp_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Outdoor Living & Pool",
        help_text="Small label above the heading"
    )
    olp_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="What the villa offers to make your stay seamless",
        help_text="Large heading for the section"
    )
    olp_description_1 = models.TextField(
        blank=True, null=True,
        default="Outdoor living here is effortless and inviting with long lunches under the shade drift into evenings that stretch gently into the night, offering space to gather with others or simply sit back and breathe.",
        help_text="First descriptive paragraph"
    )
    olp_description_2 = models.TextField(
        blank=True, null=True,
        default="Just steps away, the pool becomes a natural extension of this rhythm, a place to cool off, unwind, or spend entire days lounging by the water, where some of the best memories quietly take shape.",
        help_text="Second descriptive paragraph"
    )
    olp_button_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Learn more",
        help_text="Primary button label (e.g. 'Learn more')"
    )
    olp_outdoor_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Image for the Outdoor Living block"
    )
    olp_outdoor_title = models.CharField(
        max_length=150, blank=True, null=True,
        default="Outdoor living",
        help_text="Title for the Outdoor Living block"
    )
    olp_outdoor_desc = models.TextField(
        blank=True, null=True,
        default="Long lunches under shade, evenings that stretch into night. Space to gather, or simply sit and breathe.",
        help_text="Description for the Outdoor Living block"
    )
    olp_pool_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Image for the Pool block"
    )
    olp_pool_title = models.CharField(
        max_length=150, blank=True, null=True,
        default="Pool",
        help_text="Title for the Pool block"
    )
    olp_pool_desc = models.TextField(
        blank=True, null=True,
        default="Cool off, unwind, or spend the whole day poolside. This is where most memories are made.",
        help_text="Description for the Pool block"
    )

    # Surroundings section fields
    sur_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Surroundings",
        help_text="Small label above the heading"
    )
    sur_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="The best of the South of France, with complete peace and privacy",
        help_text="Heading for the Surroundings section"
    )
    sur_description = models.TextField(
        blank=True, null=True,
        default="Surrounded by vineyards and forest, yet minutes from Saint Tropez. Close enough for beach clubs and restaurants, far enough for complete peace.",
        help_text="Descriptive paragraph"
    )
    sur_button_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Explore",
        help_text="Button text"
    )
    sur_image_left = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Image on the top left"
    )
    sur_image_right = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Image staggered on the right"
    )

    # Reviews section fields
    rev_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="A place guests return to",
        help_text="Section heading"
    )
    rev_description = models.TextField(
        blank=True, null=True,
        default="Guests return year after year for the calm, the setting, and the feeling of complete escape",
        help_text="Short description beneath the heading"
    )

    # Booking Section
    book_label = models.CharField(max_length=255, blank=True, null=True, default="Planning & Booking")
    book_heading = models.CharField(max_length=255, blank=True, null=True, default="Check availability and plan your stay")
    book_description = models.TextField(blank=True, null=True, default="Choose your dates, check availability instantly, and book directly with us for the best experience and rates.")

    # What Happens Next
    whn_heading = models.CharField(max_length=255, blank=True, null=True, default="What Happens Next")

    # Why Book Directly With Us
    why_heading = models.CharField(max_length=255, blank=True, null=True, default="Why Book Directly With Us")
    why_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    why_btn1_text = models.CharField(max_length=255, blank=True, null=True, default="Book Now")
    why_btn2_text = models.CharField(max_length=255, blank=True, null=True, default="Inquire")

    # Book With Confidence
    bwc_heading = models.CharField(max_length=255, blank=True, null=True, default="Book With Confidence")

    # Get in Touch section fields
    git_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Connect",
        help_text="Small label above the heading (e.g. 'Connect')"
    )
    git_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Get in touch",
        help_text="Main heading for the Get in Touch section"
    )
    git_subheading = models.CharField(
        max_length=255, blank=True, null=True,
        default="We respond to inquiries within one business day",
        help_text="Subheading / response time note"
    )
    git_email_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Email",
        help_text="Label for the email block"
    )
    git_email_desc = models.CharField(
        max_length=255, blank=True, null=True,
        default="For reservations and questions",
        help_text="Short description under Email label"
    )
    git_email = models.EmailField(
        blank=True, null=True,
        default="contact@maisontropez.com",
        help_text="Contact email address"
    )
    git_phone_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Phone",
        help_text="Label for the phone block"
    )
    git_phone_desc = models.CharField(
        max_length=255, blank=True, null=True,
        default="Reach us during business hours",
        help_text="Short description under Phone label"
    )
    git_phone = models.CharField(
        max_length=50, blank=True, null=True,
        default="+33 07712 862823",
        help_text="Contact phone number"
    )
    git_location_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Location",
        help_text="Label for the location block"
    )
    git_location = models.CharField(
        max_length=255, blank=True, null=True,
        default="Cogolin, Provence-Alpes-Côte d'Azur, France",
        help_text="Location description"
    )
    git_map_url = models.URLField(
        blank=True, null=True,
        help_text="Google Maps URL for 'View on map' link"
    )

    # Other Options (Scottish Retreat) section fields
    oor_label = models.CharField(
        max_length=100, blank=True, null=True,
        default="Other Options",
        help_text="Small label above the heading"
    )
    oor_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Discover our Scottish retreat",
        help_text="Main heading"
    )
    oor_description = models.TextField(
        blank=True, null=True,
        default="We also welcome guests to our villa in the Scottish Highlands.",
        help_text="Short description paragraph"
    )
    oor_button_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Explore",
        help_text="Button label"
    )
    oor_button_url = models.URLField(
        blank=True, null=True,
        help_text="URL for the Explore button"
    )
    oor_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Property image displayed on the left"
    )

    # Prefer to Book via a Platform section
    pbp_heading = models.CharField(
        max_length=255, blank=True, null=True,
        default="Prefer to book via a platform",
        help_text="Main heading for the 'Prefer to book via a platform' section"
    )
    pbp_description = models.TextField(
        blank=True, null=True,
        default="You can also find us on Airbnb or Booking.com if you prefer, while still enjoying the same experience and service.",
        help_text="Subtitle / description text"
    )
    pbp_btn1_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Airbnb",
        help_text="Label for the first platform button"
    )
    pbp_btn1_url = models.URLField(
        blank=True, null=True,
        help_text="URL for the Airbnb listing"
    )
    pbp_btn2_text = models.CharField(
        max_length=80, blank=True, null=True,
        default="Booking.com",
        help_text="Label for the second platform button"
    )
    pbp_btn2_url = models.URLField(
        blank=True, null=True,
        help_text="URL for the Booking.com listing"
    )
    pbp_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Large image displayed below the text in this section"
    )

    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_title'),
            FieldPanel('hero_description'),
            FieldPanel('hero_fine_print'),
            FieldPanel('hero_image'),
        ], heading="Hero Section"),
        InlinePanel('gallery_images', label="Gallery images"),
        MultiFieldPanel([
            FieldPanel('ps_label'),
            FieldPanel('ps_heading'),
            FieldPanel('ps_description'),
            FieldPanel('ps_image_left'),
            FieldPanel('ps_image_right'),
        ], heading="Private Setting Section"),
        MultiFieldPanel([
            FieldPanel('ra_label'),
            FieldPanel('ra_heading'),
            FieldPanel('ra_description'),
            FieldPanel('ra_feature1_title'),
            FieldPanel('ra_feature1_desc'),
            FieldPanel('ra_feature2_title'),
            FieldPanel('ra_feature2_desc'),
            FieldPanel('ra_image'),
            FieldPanel('ra_button_text'),
        ], heading="Rooms & Amenities Section"),
        MultiFieldPanel([
            FieldPanel('rg_label'),
            FieldPanel('rg_heading'),
            FieldPanel('rg_description'),
            FieldPanel('rg_button1_text'),
            FieldPanel('rg_button2_text'),
            FieldPanel('rg_image'),
            FieldPanel('rg_image_caption_title'),
            FieldPanel('rg_image_caption_desc'),
        ], heading="Retreats & Gatherings Section"),
        MultiFieldPanel([
            FieldPanel('hc_label'),
            FieldPanel('hc_top_heading'),
            FieldPanel('hc_top_description'),
            FieldPanel('hc_top_button'),
            FieldPanel('hc_bottom_heading'),
            FieldPanel('hc_bottom_description'),
        ], heading="Home Comforts Section"),
        InlinePanel('home_comforts_images', label="Home Comforts Images"),
        MultiFieldPanel([
            FieldPanel('olp_label'),
            FieldPanel('olp_heading'),
            FieldPanel('olp_description_1'),
            FieldPanel('olp_description_2'),
            FieldPanel('olp_button_text'),
            FieldPanel('olp_outdoor_image'),
            FieldPanel('olp_outdoor_title'),
            FieldPanel('olp_outdoor_desc'),
            FieldPanel('olp_pool_image'),
            FieldPanel('olp_pool_title'),
            FieldPanel('olp_pool_desc'),
        ], heading="Outdoor Living & Pool Section"),
        MultiFieldPanel([
            FieldPanel('sur_label'),
            FieldPanel('sur_heading'),
            FieldPanel('sur_description'),
            FieldPanel('sur_button_text'),
            FieldPanel('sur_image_left'),
            FieldPanel('sur_image_right'),
        ], heading="Surroundings Section"),
        MultiFieldPanel([
            FieldPanel('rev_heading'),
            FieldPanel('rev_description'),
        ], heading="Reviews Section"),
        InlinePanel('reviews', label="Guest Reviews"),
        MultiFieldPanel([
            FieldPanel('book_label'),
            FieldPanel('book_heading'),
            FieldPanel('book_description'),
        ], heading="Booking Section"),
        MultiFieldPanel([
            FieldPanel('whn_heading'),
        ], heading="What Happens Next Section"),
        InlinePanel('whn_steps', label="What Happens Next Steps"),
        MultiFieldPanel([
            FieldPanel('why_heading'),
            FieldPanel('why_image'),
            FieldPanel('why_btn1_text'),
            FieldPanel('why_btn2_text'),
        ], heading="Why Book Directly With Us Section"),
        InlinePanel('why_benefits', label="Why Book Directly Benefits (Bullet Points)"),
        MultiFieldPanel([
            FieldPanel('bwc_heading'),
        ], heading="Book With Confidence Section"),
        InlinePanel('bwc_items', label="Book With Confidence Items"),
        MultiFieldPanel([
            FieldPanel('pbp_heading'),
            FieldPanel('pbp_description'),
            FieldPanel('pbp_btn1_text'),
            FieldPanel('pbp_btn1_url'),
            FieldPanel('pbp_btn2_text'),
            FieldPanel('pbp_btn2_url'),
            FieldPanel('pbp_image'),
        ], heading="Prefer to Book via a Platform Section"),
        MultiFieldPanel([
            FieldPanel('git_label'),
            FieldPanel('git_heading'),
            FieldPanel('git_subheading'),
            FieldPanel('git_email_label'),
            FieldPanel('git_email_desc'),
            FieldPanel('git_email'),
            FieldPanel('git_phone_label'),
            FieldPanel('git_phone_desc'),
            FieldPanel('git_phone'),
            FieldPanel('git_location_label'),
            FieldPanel('git_location'),
            FieldPanel('git_map_url'),
        ], heading="Get in Touch Section"),
        MultiFieldPanel([
            FieldPanel('oor_label'),
            FieldPanel('oor_heading'),
            FieldPanel('oor_description'),
            FieldPanel('oor_button_text'),
            FieldPanel('oor_button_url'),
            FieldPanel('oor_image'),
        ], heading="Other Options Section"),
    ]

    api_fields = [
        APIField('hero_title'),
        APIField('hero_description'),
        APIField('hero_fine_print'),
        APIField('hero_image'),
        APIField('gallery_images'),
        APIField('ps_label'),
        APIField('ps_heading'),
        APIField('ps_description'),
        APIField('ps_image_left', serializer=ImageRenditionField('original')),
        APIField('ps_image_right', serializer=ImageRenditionField('original')),
        APIField('ra_label'),
        APIField('ra_heading'),
        APIField('ra_description'),
        APIField('ra_feature1_title'),
        APIField('ra_feature1_desc'),
        APIField('ra_feature2_title'),
        APIField('ra_feature2_desc'),
        APIField('ra_image', serializer=ImageRenditionField('original')),
        APIField('ra_button_text'),
        APIField('rg_label'),
        APIField('rg_heading'),
        APIField('rg_description'),
        APIField('rg_button1_text'),
        APIField('rg_button2_text'),
        APIField('rg_image', serializer=ImageRenditionField('original')),
        APIField('rg_image_caption_title'),
        APIField('rg_image_caption_desc'),
        APIField('hc_label'),
        APIField('hc_top_heading'),
        APIField('hc_top_description'),
        APIField('hc_top_button'),
        APIField('hc_bottom_heading'),
        APIField('hc_bottom_description'),
        APIField('home_comforts_images'),
        APIField('olp_label'),
        APIField('olp_heading'),
        APIField('olp_description_1'),
        APIField('olp_description_2'),
        APIField('olp_button_text'),
        APIField('olp_outdoor_image', serializer=ImageRenditionField('original')),
        APIField('olp_outdoor_title'),
        APIField('olp_outdoor_desc'),
        APIField('olp_pool_image', serializer=ImageRenditionField('original')),
        APIField('olp_pool_title'),
        APIField('olp_pool_desc'),
        APIField('sur_label'),
        APIField('sur_heading'),
        APIField('sur_description'),
        APIField('sur_button_text'),
        APIField('sur_image_left', serializer=ImageRenditionField('original')),
        APIField('sur_image_right', serializer=ImageRenditionField('original')),
        APIField('rev_heading'),
        APIField('rev_description'),
        APIField('reviews'),
        APIField('book_label'),
        APIField('book_heading'),
        APIField('book_description'),
        APIField('whn_heading'),
        APIField('whn_steps'),
        APIField('why_heading'),
        APIField('why_image', serializer=ImageRenditionField('original')),
        APIField('why_btn1_text'),
        APIField('why_btn2_text'),
        APIField('why_benefits'),
        APIField('bwc_heading'),
        APIField('bwc_items'),
        APIField('pbp_heading'),
        APIField('pbp_description'),
        APIField('pbp_btn1_text'),
        APIField('pbp_btn1_url'),
        APIField('pbp_btn2_text'),
        APIField('pbp_btn2_url'),
        APIField('pbp_image', serializer=ImageRenditionField('original')),
        APIField('git_label'),
        APIField('git_heading'),
        APIField('git_subheading'),
        APIField('git_email_label'),
        APIField('git_email_desc'),
        APIField('git_email'),
        APIField('git_phone_label'),
        APIField('git_phone_desc'),
        APIField('git_phone'),
        APIField('git_location_label'),
        APIField('git_location'),
        APIField('git_map_url'),
        APIField('oor_label'),
        APIField('oor_heading'),
        APIField('oor_description'),
        APIField('oor_button_text'),
        APIField('oor_button_url'),
        APIField('oor_image', serializer=ImageRenditionField('original')),
    ]

class ActivitiesPage(Page):
    """Page for listing activities and events."""
    template = "home/activities_page.html"
    
    hero_title = models.CharField(max_length=255, blank=True, null=True, default="Plan Your Stay Around the Riviera Calendar")
    hero_description = models.TextField(blank=True, null=True)
    hero_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    intro_heading = models.CharField(max_length=255, blank=True, null=True, default="What's happening in Saint-Tropez & the Riviera")
    intro_description = models.TextField(blank=True, null=True)
    
    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_title'),
            FieldPanel('hero_description'),
            FieldPanel('hero_image'),
        ], heading="Hero Section"),
        MultiFieldPanel([
            FieldPanel('intro_heading'),
            FieldPanel('intro_description'),
        ], heading="Intro Section"),
        InlinePanel('activities', label="Activities/Events"),
    ]

    api_fields = [
        APIField('hero_title'),
        APIField('hero_description'),
        APIField('hero_image', serializer=ImageRenditionField('original')),
        APIField('intro_heading'),
        APIField('intro_description'),
        APIField('activities'),
    ]

class ActivityItem(Orderable):
    page = ParentalKey(ActivitiesPage, on_delete=models.CASCADE, related_name='activities')
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True, null=True, help_text="e.g. 'May' or 'September - October'")
    description = models.TextField()
    
    main_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    side_image_1 = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    side_image_2 = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    # Icons/Stats
    stat_1_text = models.CharField(max_length=100, blank=True, null=True)
    stat_2_text = models.CharField(max_length=100, blank=True, null=True)
    stat_3_text = models.CharField(max_length=100, blank=True, null=True)
    
    panels = [
        FieldPanel('title'),
        FieldPanel('subtitle'),
        FieldPanel('description'),
        MultiFieldPanel([
            FieldPanel('main_image'),
            FieldPanel('side_image_1'),
            FieldPanel('side_image_2'),
        ], heading="Images"),
        MultiFieldPanel([
            FieldPanel('stat_1_text'),
            FieldPanel('stat_2_text'),
            FieldPanel('stat_3_text'),
        ], heading="Tags/Stats"),
    ]

    api_fields = [
        APIField('title'),
        APIField('subtitle'),
        APIField('description'),
        APIField('main_image', serializer=ImageRenditionField('original')),
        APIField('side_image_1', serializer=ImageRenditionField('original')),
        APIField('side_image_2', serializer=ImageRenditionField('original')),
        APIField('stat_1_text'),
        APIField('stat_2_text'),
        APIField('stat_3_text'),
    ]

    api_fields = [
        APIField('title'),
        APIField('subtitle'),
        APIField('description'),
        APIField('main_image', serializer=ImageRenditionField('original')),
        APIField('side_image_1', serializer=ImageRenditionField('original')),
        APIField('side_image_2', serializer=ImageRenditionField('original')),
        APIField('stat_1_text'),
        APIField('stat_2_text'),
        APIField('stat_3_text'),
    ]

class ExploreVillaExperienceImage(Orderable):
    page = ParentalKey('home.ExploreVillaPage', on_delete=models.CASCADE, related_name='exp_images')
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.CASCADE, related_name='+')
    panels = [FieldPanel('image')]
    api_fields = [APIField('image', serializer=ImageRenditionField('original'))]

    class Meta:
        ordering = ['sort_order']

class ExploreVillaPage(Page):
    """Page for detailed villa exploration."""
    template = "home/explore_villa_page.html"
    
    hero_label = models.CharField(max_length=255, blank=True, null=True, default="Explore the Villa")
    hero_title = models.CharField(max_length=255, blank=True, null=True, default="Step Inside Your Private Escape")
    hero_description = models.TextField(blank=True, null=True)
    hero_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    # Experience Section
    exp_heading = models.CharField(max_length=255, default="An Experience to Remember")
    exp_description = models.TextField(blank=True, null=True)
    
    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_label'),
            FieldPanel('hero_title'),
            FieldPanel('hero_description'),
            FieldPanel('hero_image'),
        ], heading="Hero Section"),
        InlinePanel('sections', label="Villa Sections (Living Room, Bedrooms, etc.)"),
        MultiFieldPanel([
            FieldPanel('exp_heading'),
            FieldPanel('exp_description'),
            InlinePanel('exp_images', label="Experience Section Images (Max 3)", max_num=3),
        ], heading="Experience Section"),
    ]

    api_fields = [
        APIField('hero_label'),
        APIField('hero_title'),
        APIField('hero_description'),
        APIField('hero_image', serializer=ImageRenditionField('original')),
        APIField('sections'),
        APIField('exp_heading'),
        APIField('exp_description'),
        APIField('exp_images'),
    ]

from modelcluster.models import ClusterableModel

class VillaSectionItem(Orderable, ClusterableModel):
    page = ParentalKey(ExploreVillaPage, on_delete=models.CASCADE, related_name='sections')
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True, null=True)
    description = models.TextField()
    main_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    reverse_layout = models.BooleanField(default=False, help_text="Check to put image on the left")
    
    panels = [
        FieldPanel('title'),
        FieldPanel('subtitle'),
        FieldPanel('description'),
        FieldPanel('main_image'),
        FieldPanel('reverse_layout'),
        InlinePanel('thumbnails', label="Section Thumbnails"),
    ]

    api_fields = [
        APIField('title'),
        APIField('subtitle'),
        APIField('description'),
        APIField('main_image', serializer=ImageRenditionField('original')),
        APIField('reverse_layout'),
        APIField('thumbnails'),
    ]

class VillaSectionThumbnail(Orderable):
    section = ParentalKey(VillaSectionItem, on_delete=models.CASCADE, related_name='thumbnails')
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.CASCADE, related_name='+')
    
    panels = [FieldPanel('image')]
    api_fields = [APIField('image', serializer=ImageRenditionField('original'))]

class SurroundingsPage(Page):
    """Page for exploring the surroundings."""
    template = "home/surroundings_page.html"

    hero_title = models.CharField(max_length=255, default="Beyond the Villa, Saint-Tropez Awaits")
    hero_description = models.TextField(blank=True)
    hero_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
    )

    # Activities Section Header
    act_heading = models.CharField(max_length=255, default="Activities", blank=True)
    act_description = models.TextField(blank=True)

    # Restaurants Section (Specific fields for the block shown in UI)
    res_heading = models.CharField(max_length=255, default="An Experience to Remember")
    res_description = models.TextField(blank=True)

    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_title'),
            FieldPanel('hero_description'),
            FieldPanel('hero_image'),
        ], heading="Hero Section"),
        MultiFieldPanel([
            FieldPanel('act_heading'),
            FieldPanel('act_description'),
        ], heading="Activities Category Header"),
        InlinePanel('activities', label="Activities"),
        InlinePanel('places', label="Places to See"),
        MultiFieldPanel([
            FieldPanel('res_heading'),
            FieldPanel('res_description'),
            InlinePanel('restaurant_images', label="Restaurant Section Images (Max 3)", max_num=3),
        ], heading="Restaurants & Bars Section"),
    ]

    api_fields = [
        APIField('hero_title'),
        APIField('hero_description'),
        APIField('hero_image', serializer=ImageRenditionField('original')),
        APIField('act_heading'),
        APIField('act_description'),
        APIField('activities'),
        APIField('places'),
        APIField('res_heading'),
        APIField('res_description'),
        APIField('restaurant_images'),
    ]

class SurroundingsActivity(Orderable):
    page = ParentalKey(SurroundingsPage, on_delete=models.CASCADE, related_name='activities')
    title = models.CharField(max_length=255)
    description = models.TextField()
    details = models.TextField(blank=True, help_text="e.g. Address and Phone number")
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')
    
    # Optional stats/tags
    stat_1 = models.CharField(max_length=100, blank=True, help_text="e.g. 'Saint-Tropez & Gassin'")
    stat_2 = models.CharField(max_length=100, blank=True, help_text="e.g. 'Available throughout the year'")
    stat_3 = models.CharField(max_length=100, blank=True, help_text="e.g. 'Recommended for families'")

    panels = [
        FieldPanel('title'),
        FieldPanel('description'),
        FieldPanel('details'),
        FieldPanel('image'),
        MultiFieldPanel([
            FieldPanel('stat_1'),
            FieldPanel('stat_2'),
            FieldPanel('stat_3'),
        ], heading="Stats/Tags"),
    ]
    api_fields = [
        APIField('title'),
        APIField('description'),
        APIField('details'),
        APIField('image', serializer=ImageRenditionField('original')),
        APIField('stat_1'),
        APIField('stat_2'),
        APIField('stat_3'),
    ]

class SurroundingsPlace(Orderable, ClusterableModel):
    page = ParentalKey(SurroundingsPage, on_delete=models.CASCADE, related_name='places')
    title = models.CharField(max_length=255)
    description = models.TextField()
    main_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')

    panels = [
        FieldPanel('title'),
        FieldPanel('description'),
        FieldPanel('main_image'),
        InlinePanel('thumbnails', label="Additional Thumbnails (shown above description in some layouts)"),
    ]
    api_fields = [
        APIField('title'),
        APIField('description'),
        APIField('main_image', serializer=ImageRenditionField('original')),
        APIField('thumbnails'),
    ]

class SurroundingsPlaceThumbnail(Orderable):
    place = ParentalKey(SurroundingsPlace, on_delete=models.CASCADE, related_name='thumbnails')
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.CASCADE, related_name='+')
    panels = [FieldPanel('image')]
    api_fields = [APIField('image', serializer=ImageRenditionField('original'))]

class SurroundingsRestaurantImage(Orderable):
    page = ParentalKey(SurroundingsPage, on_delete=models.CASCADE, related_name='restaurant_images')
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.CASCADE, related_name='+')
    panels = [FieldPanel('image')]
    api_fields = [APIField('image', serializer=ImageRenditionField('original'))]

class PropertyDetailsPage(Page):
    """Page for technical property details and residence guide."""
    template = "home/property_details_page.html"
    
    # Hero
    hero_heading = models.CharField(max_length=255, default="Your Private Residence Guide")
    hero_description = models.TextField(blank=True)
    hero_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+'
    )
    
    # Arrival
    arrival_heading = models.CharField(max_length=255, default="Arrival")
    arrival_address = models.TextField(blank=True, default="(INSERT FULL ADDRESS)")
    arrival_from_nice = models.TextField(blank=True, help_text="Directions from Nice Airport")
    arrival_from_toulon = models.TextField(blank=True, help_text="Directions from Toulon Airport")
    arrival_final_approach = models.TextField(blank=True, help_text="Final approach details")
    arrival_parking = models.TextField(blank=True, help_text="Parking instructions")
    arrival_map = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Map image or screenshot"
    )
    
    # Access
    access_heading = models.CharField(max_length=255, default="Access")
    access_subheading = models.TextField(blank=True, default="Everything has been designed to make your arrival simple and stress-free.")
    access_gate_code = models.CharField(max_length=50, blank=True, default="[CODE]")
    access_house_entry = models.TextField(blank=True, default="[INSERT KEY SAFE OR DOOR CODE DETAILS]")
    access_btn1_text = models.CharField(max_length=100, default="Click to find us", blank=True)
    access_btn1_url = models.URLField(blank=True)
    access_btn2_text = models.CharField(max_length=100, default="Step by Step", blank=True)
    access_btn2_url = models.URLField(blank=True)
    
    # Settling In
    settling_heading = models.CharField(max_length=255, default="Settling In: Step by Step")
    
    # Wi-Fi
    wifi_heading = models.CharField(max_length=255, default="Wi-Fi")
    wifi_network = models.CharField(max_length=255, blank=True, default="[NETWORK]")
    wifi_password = models.CharField(max_length=255, blank=True, default="[PASSWORD]")

    # Outdoor Living
    outdoor_heading = models.CharField(max_length=255, default="Outdoor Living")
    outdoor_subheading = models.TextField(blank=True, default="This is where the villa really comes into its own.")
    outdoor_bullets = models.TextField(blank=True)
    outdoor_note = models.TextField(blank=True, default="Please take care around the pool area, especially with children.")
    outdoor_image_1 = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="First large image"
    )
    outdoor_image_2 = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Second narrow image"
    )

    # Local Living
    local_heading = models.CharField(max_length=255, default="Local Living")
    local_subheading = models.TextField(blank=True, default="You are perfectly placed to experience the best of the Riviera.")
    local_text = models.TextField(blank=True)
    local_bullets_left = models.TextField(blank=True)
    local_bullets_right = models.TextField(blank=True)
    local_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Top Left Image"
    )
    local_image_2 = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Top Right Image"
    )
    local_image_3 = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Bottom Left Image"
    )
    local_image_4 = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Bottom Right Image"
    )
    
    # During Your Stay
    support_heading = models.CharField(max_length=255, default="During Your Stay")
    support_subheading = models.TextField(blank=True, default="We are here to support you, without ever being intrusive.")
    support_label = models.CharField(max_length=255, default="Phone")
    support_name = models.CharField(max_length=255, default="Nichola Anders")
    support_phone = models.CharField(max_length=255, default="+33609065188")
    support_note = models.TextField(blank=True, default="* WhatsApp is usually the quickest way to reach us.")
    support_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Support Section Image"
    )

    # Departure
    departure_heading = models.CharField(max_length=255, default="Departure")
    departure_text = models.TextField(blank=True)
    departure_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Departure Section Image"
    )
    
    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_heading'),
            FieldPanel('hero_description'),
            FieldPanel('hero_image'),
        ], heading="Hero Section"),
        
        MultiFieldPanel([
            FieldPanel('arrival_heading'),
            FieldPanel('arrival_address'),
            FieldPanel('arrival_from_nice'),
            FieldPanel('arrival_from_toulon'),
            FieldPanel('arrival_final_approach'),
            FieldPanel('arrival_parking'),
            FieldPanel('arrival_map'),
        ], heading="Arrival Directions"),

        MultiFieldPanel([
            FieldPanel('access_heading'),
            FieldPanel('access_subheading'),
            FieldPanel('access_gate_code'),
            FieldPanel('access_house_entry'),
        ], heading="Property Access"),

        MultiFieldPanel([
            FieldPanel('wifi_heading'),
            FieldPanel('wifi_network'),
            FieldPanel('wifi_password'),
        ], heading="Wi-Fi Configuration"),

        MultiFieldPanel([
            FieldPanel('settling_heading'),
            InlinePanel('settling_steps', label="Settling In Steps"),
        ], heading="Settling In"),

        MultiFieldPanel([
            InlinePanel('house_sections', label="House Sections"),
        ], heading="The House"),

        MultiFieldPanel([
            FieldPanel('outdoor_heading'),
            FieldPanel('outdoor_subheading'),
            FieldPanel('outdoor_bullets'),
            FieldPanel('outdoor_note'),
            FieldPanel('outdoor_image_1'),
            FieldPanel('outdoor_image_2'),
        ], heading="Outdoor Living"),

        MultiFieldPanel([
            FieldPanel('local_heading'),
            FieldPanel('local_subheading'),
            FieldPanel('local_text'),
            FieldPanel('local_bullets_left'),
            FieldPanel('local_bullets_right'),
            FieldPanel('local_image'),
            FieldPanel('local_image_2'),
            FieldPanel('local_image_3'),
            FieldPanel('local_image_4'),
        ], heading="Local Living"),

        MultiFieldPanel([
            FieldPanel('support_heading'),
            FieldPanel('support_subheading'),
            FieldPanel('support_label'),
            FieldPanel('support_name'),
            FieldPanel('support_phone'),
            FieldPanel('support_note'),
            FieldPanel('support_image'),
        ], heading="During Your Stay"),

        MultiFieldPanel([
            FieldPanel('departure_heading'),
            FieldPanel('departure_text'),
            FieldPanel('departure_image'),
        ], heading="Departure Instructions"),
    ]
    
    api_fields = [
        APIField('hero_heading'),
        APIField('hero_description'),
        APIField('hero_image', serializer=ImageRenditionField('original')),
        APIField('arrival_heading'),
        APIField('arrival_address'),
        APIField('arrival_from_nice'),
        APIField('arrival_from_toulon'),
        APIField('arrival_final_approach'),
        APIField('arrival_parking'),
        APIField('arrival_map', serializer=ImageRenditionField('original')),
        APIField('access_heading'),
        APIField('access_subheading'),
        APIField('access_gate_code'),
        APIField('access_house_entry'),
        APIField('wifi_heading'),
        APIField('wifi_network'),
        APIField('wifi_password'),
        APIField('outdoor_heading'),
        APIField('outdoor_subheading'),
        APIField('outdoor_bullets'),
        APIField('outdoor_note'),
        APIField('outdoor_image_1', serializer=ImageRenditionField('original')),
        APIField('outdoor_image_2', serializer=ImageRenditionField('original')),
        APIField('settling_heading'),
        APIField('settling_steps'),
        APIField('house_sections'),
        APIField('local_heading'),
        APIField('local_subheading'),
        APIField('local_text'),
        APIField('local_bullets_left'),
        APIField('local_bullets_right'),
        APIField('local_image', serializer=ImageRenditionField('original')),
        APIField('local_image_2', serializer=ImageRenditionField('original')),
        APIField('local_image_3', serializer=ImageRenditionField('original')),
        APIField('local_image_4', serializer=ImageRenditionField('original')),
        APIField('support_heading'),
        APIField('support_subheading'),
        APIField('support_label'),
        APIField('support_name'),
        APIField('support_phone'),
        APIField('support_note'),
        APIField('support_image', serializer=ImageRenditionField('original')),
        APIField('departure_heading'),
        APIField('departure_text'),
        APIField('departure_image', serializer=ImageRenditionField('original')),
    ]

class PropertyDetailsStep(Orderable):
    page = ParentalKey(PropertyDetailsPage, on_delete=models.CASCADE, related_name='settling_steps')
    title = models.CharField(max_length=255)
    description = models.TextField()
    
    panels = [
        FieldPanel('title'),
        FieldPanel('description'),
    ]
    api_fields = [APIField('title'), APIField('description')]

class PropertyDetailsHouseSection(Orderable):
    page = ParentalKey(PropertyDetailsPage, on_delete=models.CASCADE, related_name='house_sections')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+'
    )
    
    panels = [
        FieldPanel('title'),
        FieldPanel('description'),
        FieldPanel('image'),
    ]
    api_fields = [
        APIField('title'), 
        APIField('description'),
        APIField('image', serializer=ImageRenditionField('original'))
    ]

class BookYourStayPage(Page):
    # Hero / Top
    hero_heading = models.CharField(max_length=255, default="Book Your Stay")
    hero_description = models.TextField(blank=True, default="Plan your escape to Maison Tropez.")
    hero_image = models.ForeignKey(
        'wagtailimages.Image',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Hero Image"
    )
    hero_video = models.ForeignKey(
        'wagtaildocs.Document',
        null=True, blank=True,
        on_delete=models.SET_NULL,
        related_name='+',
        help_text="Calendar Preview Video File"
    )

    @property
    def hero_video_url(self):
        if self.hero_video:
            return self.hero_video.url
        return None

    # Booking Section
    book_label = models.CharField(max_length=255, blank=True, null=True, default="Book your Stay")
    book_heading = models.CharField(max_length=255, blank=True, null=True, default="Check availability and plan your stay")
    book_description = models.TextField(blank=True, null=True, default="Choose your dates, check availability instantly, and book directly with us for the best experience and rates.")

    # What Happens Next
    whn_heading = models.CharField(max_length=255, blank=True, null=True, default="What Happens Next")

    # Why Book Directly With Us
    why_heading = models.CharField(max_length=255, blank=True, null=True, default="Why Book Directly With Us")
    why_image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')

    # Book With Confidence
    bwc_heading = models.CharField(max_length=255, blank=True, null=True, default="Book With Confidence")

    # Get in Touch
    git_label = models.CharField(max_length=100, blank=True, null=True, default="Connect")
    git_heading = models.CharField(max_length=255, blank=True, null=True, default="Get in touch")
    git_subheading = models.CharField(max_length=255, blank=True, null=True, default="We respond to inquiries within one business day")
    git_email_label = models.CharField(max_length=100, blank=True, null=True, default="Email")
    git_email_desc = models.CharField(max_length=255, blank=True, null=True, default="For reservations and questions")
    git_email = models.EmailField(blank=True, null=True, default="contact@maisontropez.com")
    git_phone_label = models.CharField(max_length=100, blank=True, null=True, default="Phone")
    git_phone_desc = models.CharField(max_length=255, blank=True, null=True, default="Reach us during business hours")
    git_phone = models.CharField(max_length=50, blank=True, null=True, default="+33 07712 862823")
    git_location_label = models.CharField(max_length=100, blank=True, null=True, default="Location")
    git_location = models.CharField(max_length=255, blank=True, null=True, default="Cogolin, Provence-Alpes-Côte d'Azur, France")
    git_map_url = models.URLField(blank=True, null=True)

    # Prefer to Book via a Platform
    pbp_heading = models.CharField(max_length=255, blank=True, null=True, default="Prefer to book via a platform")
    pbp_description = models.TextField(blank=True, null=True, default="You can also find us on Airbnb or Booking.com if you prefer, while still enjoying the same experience and service.")
    pbp_btn1_text = models.CharField(max_length=80, blank=True, null=True, default="Airbnb")
    pbp_btn1_url = models.URLField(blank=True, null=True)
    pbp_btn2_text = models.CharField(max_length=80, blank=True, null=True, default="Booking.com")
    pbp_btn2_url = models.URLField(blank=True, null=True)
    pbp_image = models.ForeignKey('wagtailimages.Image', null=True, blank=True, on_delete=models.SET_NULL, related_name='+')

    content_panels = Page.content_panels + [
        MultiFieldPanel([
            FieldPanel('hero_heading'),
            FieldPanel('hero_description'),
            FieldPanel('hero_image'),
            FieldPanel('hero_video'),
        ], heading="Hero Section"),
        MultiFieldPanel([
            FieldPanel('book_label'),
            FieldPanel('book_heading'),
            FieldPanel('book_description'),
        ], heading="Booking Section"),
        MultiFieldPanel([
            FieldPanel('whn_heading'),
            InlinePanel('whn_steps', label="What Happens Next Steps"),
        ], heading="What Happens Next"),
        MultiFieldPanel([
            FieldPanel('why_heading'),
            FieldPanel('why_image'),
            InlinePanel('why_benefits', label="Why Book Benefits"),
        ], heading="Why Book Directly"),
        MultiFieldPanel([
            FieldPanel('bwc_heading'),
            InlinePanel('bwc_items', label="Confidence Items"),
        ], heading="Book With Confidence"),
        MultiFieldPanel([
            FieldPanel('pbp_heading'),
            FieldPanel('pbp_description'),
            FieldPanel('pbp_btn1_text'),
            FieldPanel('pbp_btn1_url'),
            FieldPanel('pbp_btn2_text'),
            FieldPanel('pbp_btn2_url'),
            FieldPanel('pbp_image'),
        ], heading="Platform Booking"),
        MultiFieldPanel([
            FieldPanel('git_label'),
            FieldPanel('git_heading'),
            FieldPanel('git_subheading'),
            FieldPanel('git_email_label'),
            FieldPanel('git_email_desc'),
            FieldPanel('git_email'),
            FieldPanel('git_phone_label'),
            FieldPanel('git_phone_desc'),
            FieldPanel('git_phone'),
            FieldPanel('git_location_label'),
            FieldPanel('git_location'),
            FieldPanel('git_map_url'),
        ], heading="Get In Touch"),
    ]

    api_fields = [
        APIField('hero_heading'),
        APIField('hero_description'),
        APIField('hero_image', serializer=ImageRenditionField('original')),
        APIField('hero_video_url'),
        APIField('book_label'),
        APIField('book_heading'),
        APIField('book_description'),
        APIField('whn_heading'),
        APIField('whn_steps'),
        APIField('why_heading'),
        APIField('why_image', serializer=ImageRenditionField('original')),
        APIField('why_benefits'),
        APIField('bwc_heading'),
        APIField('bwc_items'),
        APIField('pbp_heading'),
        APIField('pbp_description'),
        APIField('pbp_btn1_text'),
        APIField('pbp_btn1_url'),
        APIField('pbp_btn2_text'),
        APIField('pbp_btn2_url'),
        APIField('pbp_image', serializer=ImageRenditionField('original')),
        APIField('git_label'),
        APIField('git_heading'),
        APIField('git_subheading'),
        APIField('git_email_label'),
        APIField('git_email_desc'),
        APIField('git_email'),
        APIField('git_phone_label'),
        APIField('git_phone_desc'),
        APIField('git_phone'),
        APIField('git_location_label'),
        APIField('git_location'),
        APIField('git_map_url'),
    ]

class BookYourStayPageWhatHappensNextStep(Orderable):
    page = ParentalKey(BookYourStayPage, on_delete=models.CASCADE, related_name='whn_steps')
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')

    panels = [
        FieldPanel('image'),
        FieldPanel('title'),
        FieldPanel('description'),
    ]
    api_fields = [
        APIField('image', serializer=ImageRenditionField('original')),
        APIField('title'),
        APIField('description'),
    ]

class BookYourStayPageWhyBookBenefit(Orderable):
    page = ParentalKey(BookYourStayPage, on_delete=models.CASCADE, related_name='why_benefits')
    text = models.CharField(max_length=255)

    panels = [
        FieldPanel('text'),
    ]
    api_fields = [
        APIField('text'),
    ]

class BookYourStayPageConfidenceItem(Orderable):
    page = ParentalKey(BookYourStayPage, on_delete=models.CASCADE, related_name='bwc_items')
    text = models.CharField(max_length=255)
    image = models.ForeignKey('wagtailimages.Image', on_delete=models.SET_NULL, null=True, blank=True, related_name='+')

    panels = [
        FieldPanel('image'),
        FieldPanel('text'),
    ]
    api_fields = [
        APIField('image', serializer=ImageRenditionField('original')),
        APIField('text'),
    ]

@register_snippet
class ContactQuery(models.Model):
    name = models.CharField(max_length=255)
    phone = models.CharField(max_length=50, blank=True, null=True)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    panels = [
        FieldPanel('name'),
        FieldPanel('phone'),
        FieldPanel('email'),
        FieldPanel('message'),
    ]

    def __str__(self):
        return f"{self.name} - {self.email}"


