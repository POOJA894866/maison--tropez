import os
import sys
import django

backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(backend_dir)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings.dev')
django.setup()

from home.models import BookYourStayPage, BookYourStayPageWhatHappensNextStep, BookYourStayPageWhyBookBenefit, BookYourStayPageConfidenceItem

book_page = BookYourStayPage.objects.filter(slug="book-your-stay").first()
if book_page:
    # Clear existing items if any to avoid duplication
    BookYourStayPageWhatHappensNextStep.objects.filter(page=book_page).delete()
    BookYourStayPageWhyBookBenefit.objects.filter(page=book_page).delete()
    BookYourStayPageConfidenceItem.objects.filter(page=book_page).delete()

    # Seed What Happens Next steps
    steps = [
        ("Select your dates", "Visit the calendar to see when Maison Tropez is open. Whether you're planning a family escape or a cultural retreat, find the window that fits you."),
        ("Share your vision", "Tell us about your group, your needs, any special requests. We'll confirm everything and prepare the villa for your arrival."),
        ("Confirm details", "The villa is ready. The oak forest is quiet. The vineyards stretch toward the horizon. Your retreat begins now."),
        ("Arrive and settle", "Whether you seek a quiet family escape or wish to host a workshop among the oaks, the villa's schedule awaits your selection.")
    ]
    for sort_order, (title, desc) in enumerate(steps):
        BookYourStayPageWhatHappensNextStep.objects.create(
            page=book_page,
            title=title,
            description=desc,
            sort_order=sort_order
        )

    # Seed direct booking benefits
    benefits = [
        ("Best Rate Guarantee", "Book direct for the lowest available price, with no booking fees or platform commissions."),
        ("Direct Communication", "Speak directly with us for personal service, custom requests, and local recommendations."),
        ("Flexible Terms", "Enjoy more flexible cancellation and booking policies when you secure your stay directly with us.")
    ]
    for sort_order, (title, desc) in enumerate(benefits):
        BookYourStayPageWhyBookBenefit.objects.create(
            page=book_page,
            title=title,
            description=desc,
            sort_order=sort_order
        )

    # Seed Confidence items
    confidence = [
        ("Secure Payment", "Your payments are protected and processed securely through our trusted providers."),
        ("Verified Listing", "Maison Tropez is a fully registered and certified villa under French tourism regulations."),
        ("On-Site Support", "Our dedicated local property manager is available to assist you throughout your stay.")
    ]
    for sort_order, (title, desc) in enumerate(confidence):
        BookYourStayPageConfidenceItem.objects.create(
            page=book_page,
            title=title,
            description=desc,
            sort_order=sort_order
        )

    # Save and publish revision
    revision = book_page.save_revision()
    revision.publish()
    print("Successfully seeded all BookYourStayPage orderables and published page!")
else:
    print("BookYourStayPage not found!")
