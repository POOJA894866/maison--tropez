import os

brain_dir = r"C:\Users\Admin\.gemini\antigravity\brain"
print("Conversations found:")
for name in os.listdir(brain_dir):
    full_path = os.path.join(brain_dir, name)
    if os.path.isdir(full_path):
        print(f"Conversation ID: {name}")
