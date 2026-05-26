with open("c:/Users/Admin/OneDrive/Desktop/Maison tropez/backend/home/models.py", "r", encoding="utf-8") as f:
    lines = f.readlines()

in_homepage = False
for idx, line in enumerate(lines):
    if "class HomePage(" in line:
        in_homepage = True
        print(f"HomePage starts at line {idx+1}")
    if in_homepage and "class " in line and "class HomePage(" not in line:
        print(f"HomePage ends at line {idx+1}")
        in_homepage = False
