import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import HomePage, BookYourStayPage
from wagtail.models import Page

home = HomePage.objects.first()
if home:
    # Check if BookYourStayPage already exists
    book_page = BookYourStayPage.objects.filter(slug="book-your-stay").first()
    if not book_page:
        book_page = BookYourStayPage(
            title="Book your Stay",
            slug="book-your-stay",
            book_label="Book your Stay",
            book_heading="Check availability and plan your stay",
            book_description="Choose your dates, check availability instantly, and book directly with us for the best experience and rates.",
            whn_heading="What Happens Next",
            why_heading="Why Book Directly With Us",
            bwc_heading="Book With Confidence",
            pbp_heading="Prefer to book via a platform",
            pbp_description="You can also find us on Airbnb or Booking.com if you prefer, while still enjoying the same experience and service.",
            pbp_btn1_text="Airbnb",
            pbp_btn2_text="Booking.com",
            git_label="Connect",
            git_heading="Get in touch",
            git_subheading="We respond to inquiries within one business day",
            git_email_label="Email",
            git_email_desc="For reservations and questions",
            git_email="contact@maisontropez.com",
            git_phone_label="Phone",
            git_phone_desc="Reach us during business hours",
            git_phone="+33 07712 862823",
            git_location_label="Location",
            git_location="Cogolin, Provence-Alpes-Côte d'Azur, France",
        )
        home.add_child(instance=book_page)
        print("Successfully created BookYourStayPage under HomePage!")
    else:
        print("BookYourStayPage already exists!")

    # Let's make sure it is published
    revision = book_page.save_revision()
    revision.publish()
    print("Successfully published BookYourStayPage!")
else:
    print("No HomePage found!")
