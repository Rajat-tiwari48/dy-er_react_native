
import os
import re

# Directory to scan
ROOT_DIR = r"d:\dyler_github\new_copy_090226\src"

def fix_nested_imports(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return

    new_lines = []
    # State tracking
    in_import_block = False
    
    pending_imports = []
    modified = False
    
    for line in lines:
        stripped = line.strip()
        
        # IGNORE comments
        if stripped.startswith('//') or stripped.startswith('/*') or stripped.startswith('*'):
             new_lines.append(line)
             continue

        # 1. Check for nested import FIRST
        if in_import_block and stripped.startswith('import '):
            # This is the corruption!
            print(f"  Found nested import in {os.path.basename(file_path)}: {stripped}")
            pending_imports.append(line)
            modified = True
            continue

        # 2. Check start of block
        # Start of block:
        # 1. "import {"
        # 2. "import Default, {"
        if stripped.startswith('import ') and '{' in stripped and '}' not in stripped:
            if not in_import_block:
                in_import_block = True
            new_lines.append(line)
            continue
            
        # 3. Check end of block
        if in_import_block and '}' in stripped:
            in_import_block = False
            new_lines.append(line)
            # Append any pending imports
            if pending_imports:
                new_lines.extend(pending_imports)
                pending_imports = []
            continue
            
        new_lines.append(line)

    if modified:
        print(f"Updating {file_path}")
        with open(file_path, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)

def main():
    print("Starting Final Nested Import Fix...")
    for root, dirs, files in os.walk(ROOT_DIR):
        for file in files:
            if file.lower().endswith(('.tsx', '.jsx', '.js', '.ts')):
                fix_nested_imports(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
