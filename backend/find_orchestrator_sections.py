with open("c:/Users/Admin/OneDrive/Desktop/Maison tropez/frontend/src/app/HomeClientOrchestrator.jsx", "r", encoding="utf-8") as f:
    lines = f.readlines()

for idx, line in enumerate(lines):
    if "import" in line or "<" in line and "Section" in line:
        print(f"Line {idx+1}: {line.strip()}")
