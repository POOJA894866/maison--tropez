import os
import sys
import django

sys.path.append(r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\backend")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mysite.settings.dev")
django.setup()

from django.contrib.auth.models import User

users = User.objects.all()
print(f"Total users: {users.count()}")
for u in users:
    print(f"Username: {u.username} | Email: {u.email} | IsSuperuser: {u.is_superuser} | IsActive: {u.is_active}")
