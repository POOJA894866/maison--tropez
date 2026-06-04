from django.test import TestCase
from home.models import HomePage

from wagtail.models import Page, Site
from wagtail.test.utils import WagtailPageTestCase


class HomeSetUpTests(WagtailPageTestCase):
    """
    Tests for basic page structure setup and HomePage creation.
    """

    def test_root_create(self):
        root_page = Page.objects.get(pk=1)
        self.assertIsNotNone(root_page)

    def test_homepage_create(self):
        root_page = Page.objects.get(pk=1)
        homepage = HomePage(title="Home")
        root_page.add_child(instance=homepage)
        self.assertTrue(HomePage.objects.filter(title="Home").exists())


class HomeTests(WagtailPageTestCase):
    """
    Tests for homepage functionality and rendering.
    """

    def setUp(self):
        """
        Create a homepage instance for testing.
        """
        root_page = Page.get_first_root_node()
        Site.objects.create(hostname="testsite", root_page=root_page, is_default_site=True)
        self.homepage = HomePage(title="Home")
        root_page.add_child(instance=self.homepage)

    def test_homepage_is_renderable(self):
        self.assertPageIsRenderable(self.homepage)

    def test_homepage_template_used(self):
        response = self.client.get(self.homepage.url)
        self.assertTemplateUsed(response, "home_page.html")


class ContactQueryAPITests(TestCase):
    """
    Tests for the headless query submission API endpoint and email notifications.
    """
    def test_submit_query_success_sends_email(self):
        from django.urls import reverse
        from django.core import mail
        from home.models import ContactQuery

        url = reverse("submit_query")
        data = {
            "name": "Jane Doe",
            "phone": "+1234567890",
            "email": "janedoe@example.com",
            "message": "Hello, I am interested in booking the villa."
        }

        # Clear existing mail outbox
        mail.outbox = []

        response = self.client.post(url, data=data, content_type="application/json")
        self.assertEqual(response.status_code, 201)
        self.assertIn("success", response.json())

        # Verify it was saved to the database
        self.assertTrue(ContactQuery.objects.filter(email="janedoe@example.com").exists())

        # Verify email was sent
        self.assertEqual(len(mail.outbox), 1)
        email = mail.outbox[0]
        self.assertEqual(email.subject, "New Contact Query from Jane Doe")
        self.assertIn("poojashetty00001@gmail.com", email.to)
        self.assertIn("Jane Doe", email.body)
        self.assertIn("janedoe@example.com", email.body)
        self.assertIn("Hello, I am interested in booking the villa.", email.body)

    def test_submit_query_missing_fields(self):
        from django.urls import reverse
        url = reverse("submit_query")
        
        # Missing required name and message
        data = {
            "email": "janedoe@example.com"
        }

        response = self.client.post(url, data=data, content_type="application/json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("error", response.json())

