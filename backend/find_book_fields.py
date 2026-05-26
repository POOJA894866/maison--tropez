with open("c:/Users/Admin/OneDrive/Desktop/Maison tropez/backend/home/models.py", "r", encoding="utf-8") as f:
    lines = f.readlines()

for idx, line in enumerate(lines):
    if "book_" in line or "Planning & Booking" in line:
        print(f"Line {idx+1}: {line.strip()}")
