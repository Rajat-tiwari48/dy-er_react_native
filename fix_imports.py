
import os
import re

def fix_imports(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return

    # Check for imports from Theme
    theme_symbols = set()
    
    # 1. Identify what is imported from `.../Theme`
    for i, line in enumerate(lines):
        # Broad check for Theme import
        # Regex to capture content inside { ... }
        # Look for line ending with 'Theme";' or 'Theme";' or 'Theme'
        if 'import' in line and (re.search(r'Theme["\']', line) or re.search(r'Theme/index["\']', line)):
             # Exclude specific sub-paths like Theme/Colors or Theme/Fonts if they appear here (unlikely for "Theme")
             if 'Theme/Colors' not in line and 'Theme/Fonts' not in line:
                match = re.search(r'\{([^}]+)\}', line)
                if match:
                    # Clean up spacing and split
                    symbols = [s.strip() for s in match.group(1).split(',')]
                    for s in symbols:
                        if s: theme_symbols.add(s)

    if not theme_symbols:
        # No general Theme import found, so duplicates from Fonts won't clash with it
        return
        
    print(f"Checking {file_path}. Found Theme symbols: {theme_symbols}")

    new_lines = []
    modified = False
    
    for line in lines:
        # 2. Check for imports from `.../Theme/Fonts`
        if 'import' in line and (re.search(r'Theme/Fonts["\']', line)):
            match = re.search(r'\{([^}]+)\}', line)
            
            if match:
                current_symbols = [s.strip() for s in match.group(1).split(',')]
                kept_symbols = []
                for s in current_symbols:
                    if s in theme_symbols:
                        print(f"  Removing duplicate symbol '{s}' imported from Fonts")
                        modified = True
                    else:
                        kept_symbols.append(s)
                
                if not kept_symbols:
                    print("  Removing empty Fonts import line")
                    modified = True
                    continue # Skip adding this line
                else:
                    # Reconstruct line. Use original quote style if possible? default to "
                    # Get the path part
                    path_part = line.split('from')[1].strip()
                    new_line = f'import {{ {", ".join(kept_symbols)} }} from {path_part}\n'
                    new_lines.append(new_line)
            else:
                new_lines.append(line)
        else:
            new_lines.append(line)
            
    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)
        print(f"Fixed duplicates in {file_path}")

def main():
    root_dir = r"d:\dyler_github\new_copy_090226\src"
    
    # Walk specifically
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.js') or file.endswith('.jsx'):
                fix_imports(os.path.join(root, file))

if __name__ == "__main__":
    main()
