import os
import zipfile

def run_backup():
    project_root = r"C:\Users\Admin\OneDrive\Desktop\Maison tropez"
    zip_path = os.path.join(project_root, "project_backup.zip")
    
    exclude_dirs = {
        'node_modules', '.next', '.git', 'venv', 'env', 
        '__pycache__', '.gemini', '.cache', 'out', 'build', 'dist'
    }
    exclude_files = {'project_backup.zip', 'backup_project.py'}

    print("Starting backup...")
    count = 0
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(project_root):
            # Modify dirs in-place to avoid walking down excluded directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                if file in exclude_files:
                    continue
                if file.endswith('.pyc') or file.endswith('.log') or file.endswith('.zip'):
                    continue
                
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, project_root)
                zipf.write(full_path, rel_path)
                count += 1
                
    print(f"Backup complete! Archived {count} files in: {zip_path}")

if __name__ == "__main__":
    run_backup()
