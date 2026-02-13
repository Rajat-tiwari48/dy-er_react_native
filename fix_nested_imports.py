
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
    
    # We need to identify lines that are imports, but are inside another import block.
    # An import block starts with `import {` (and doesn't end with `}` on same line) 
    # OR it's just a multi-line import.
    
    # Simpler heuristic:
    # If we see `import ...` and we are already `in_import_block`, that's bad.
    # But wait, `import` keyword is valid in other contexts (comments, strings).
    # Assuming code is mostly valid except for this specific corruption.
    
    # Let's collect all "bad" imports found inside blocks, and move them AFTER the block.
    
    pending_imports = []
    modified = False
    
    for line in lines:
        stripped = line.strip()
        
        # Check start of block
        if stripped.startswith('import {') and '}' not in stripped:
            in_import_block = True
            new_lines.append(line)
            continue
            
        # Check end of block
        if in_import_block and '}' in stripped:
            in_import_block = False
            new_lines.append(line)
            # Append any pending imports that were wrongly inside
            if pending_imports:
                new_lines.extend(pending_imports)
                pending_imports = []
            continue
            
        # Check for nested import
        if in_import_block and stripped.startswith('import '):
            # This is the corruption!
            # e.g. "import Colors from ..."
            print(f"  Found nested import in {os.path.basename(file_path)}: {stripped}")
            pending_imports.append(line)
            modified = True
            continue
            
        new_lines.append(line)

    if modified:
        print(f"Updating {file_path}")
        with open(file_path, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)

def main():
    print("Starting Nested Import Fix...")
    for root, dirs, files in os.walk(ROOT_DIR):
        for file in files:
            if file.lower().endswith(('.tsx', '.jsx', '.js', '.ts')):
                fix_nested_imports(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
