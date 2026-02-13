
import os

FILE_PATH = r"d:\dyler_github\new_copy_090226\src\Screens\Other\MasterSearch\MasterSearch.tsx"


def debug_file():
    with open(FILE_PATH, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    in_import_block = False
    output = []
    
    output.append(f"Scanning {FILE_PATH}...")
    for i, line in enumerate(lines):
        line_num = i + 1
        stripped = line.strip()
        
        # Ignore comments
        if stripped.startswith('//') or stripped.startswith('/*') or stripped.startswith('*'):
            continue

        if in_import_block:
             output.append(f"Line {line_num} (in block): {stripped}")

        # Check for nested import
        if in_import_block and stripped.startswith('import '):
             output.append(f"!!! NESTED IMPORT DETECTED at Line {line_num}: {stripped}")

        # Start of block
        if stripped.startswith('import ') and '{' in stripped and '}' not in stripped:
            if not in_import_block:
                output.append(f"Block STARTED at Line {line_num}: {stripped}")
                in_import_block = True
        
        # End of block
        elif in_import_block and '}' in stripped:
            output.append(f"Block ENDED at Line {line_num}: {stripped}")
            in_import_block = False

    with open("debug_output.txt", "w", encoding="utf-8") as f:
        f.write('\n'.join(output))

if __name__ == "__main__":
    debug_file()
