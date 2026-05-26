import json

log_path = r"C:\Users\Admin\.gemini\antigravity\brain\c93a864a-4212-421e-9ccb-b53684c83de3\.system_generated\logs\overview.txt"

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            if data.get('step_index') == 100 or 'clock' in str(data.get('content')):
                print("Found Step 100/Clock content:")
                print(data.get('content'))
                print("-" * 50)
        except Exception as e:
            pass
