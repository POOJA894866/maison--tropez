from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
from django.conf import settings
from .models import ContactQuery

class SubmitQueryView(APIView):
    def post(self, request, *args, **kwargs):
        name = request.data.get('name')
        phone = request.data.get('phone', '')
        email = request.data.get('email')
        message = request.data.get('message')

        if not name or not email or not message:
            return Response(
                {"error": "Name, email, and message are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Save to database
        contact_query = ContactQuery.objects.create(
            name=name,
            phone=phone,
            email=email,
            message=message
        )

        # Send email
        try:
            recipient_list = getattr(settings, 'CONTACT_FORM_RECIPIENT_LIST', [settings.DEFAULT_FROM_EMAIL])
            send_mail(
                subject=f"New Contact Query from {name}",
                message=f"Name: {name}\nPhone: {phone}\nEmail: {email}\n\nMessage:\n{message}",
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=recipient_list,
            )
        except Exception as e:
            # Log the error but don't fail the response since the query was saved to DB
            print(f"Error sending email: {e}")

        return Response({"success": "Your query has been submitted."}, status=status.HTTP_201_CREATED)
