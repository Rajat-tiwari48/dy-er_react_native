
import os
import re

TARGET_FILES = [
    r"src\Screens\Other\ServiceSelectionScreen.tsx",
    r"src\Screens\Settings\DeleteprofilePopup.tsx",
    r"src\Screens\TabScreens\ContactTab\TopProfileHeader.tsx",
    r"src\Screens\TabScreens\StatusTab\StatusView\StatusBottomView.tsx",
    r"src\Screens\TabScreens\StatusTab\StatusView\StatusText.tsx",
    r"src\Screens\Settings\Settingpopup.tsx"
]

def fix_specific_file(file_path):
    print(f"Processing {file_path}")
    if not os.path.exists(file_path):
        print("  File not found")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    theme_imports = set()
    
    # 1. Scan for main theme imports
    for line in lines:
        if 'import' in line and ('/Theme' in line or 'Theme"' in line or "Theme'" in line) and ('/Theme/Fonts' not in line) and ('/Theme/Colors' not in line):
             match = re.search(r'\{([^}]+)\}', line)
             if match:
                 syms = [s.strip() for s in match.group(1).split(',')]
                 for s in syms:
                     if s: theme_imports.add(s)

    if not theme_imports:
        print("  No main Theme imports found. Skipping.")
        # But we might still need to fix JSX in Settingpopup.tsx even if imports aren't the issue (though they likely are)
    else:
        print(f"  Theme imports: {theme_imports}")

    new_lines = []
    modified = False

    for line in lines:
        # Fix Import Duplicates
        if 'import' in line and '/Theme/Fonts' in line:
            match = re.search(r'\{([^}]+)\}', line)
            if match:
                 syms = [s.strip() for s in match.group(1).split(',')]
                 kept = []
                 for s in syms:
                     if s in theme_imports:
                         print(f"  Removing duplicate: {s}")
                         modified = True
                     else:
                         kept.append(s)
                 
                 if not kept:
                     print("  Removing empty Fonts import line")
                     modified = True
                     continue # Drop line
                 else:
                     # Reconstruct line
                     path_match = re.search(r'from\s+[\'"]([^"\']+)[\'"]', line)
                     if path_match:
                         path = path_match.group(1)
                         new_lines.append(f'import {{ {", ".join(kept)} }} from "{path}";\n')
                         modified = True
                         continue
            new_lines.append(line)
        
        # Fix JSX Error in Settingpopup.tsx
        # placeholderTextColor=Colors.hex_a0a0a0
        elif 'placeholderTextColor=Colors' in line and 'Settingpopup.tsx' in file_path:
             print("  Fixing JSX error")
             # Replace strict match or regex
             new_line = line.replace('placeholderTextColor=Colors', 'placeholderTextColor={Colors')
             # It needs closing brace too?
             # The line probably looks like: placeholderTextColor=Colors.hex_a0a0a0
             # We want: placeholderTextColor={Colors.hex_a0a0a0}
             
             # Regex to capture the color prop
             # placeholderTextColor=Colors.([\w_]+)
             
             param_match = re.search(r'placeholderTextColor=(Colors\.[\w_]+)', line)
             if param_match:
                 full_prop = param_match.group(0) # placeholderTextColor=Colors.hex_a0a0a0
                 val_prop = param_match.group(1)  # Colors.hex_a0a0a0
                 new_line = line.replace(full_prop, f'placeholderTextColor={{{val_prop}}}')
                 new_lines.append(new_line)
                 modified = True
             else:
                 new_lines.append(line)
        else:
            new_lines.append(line)

    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)
        print("  File updated.")
    else:
        print("  No changes made.")

def main():
    root = r"d:\dyler_github\new_copy_090226"
    for rel_path in TARGET_FILES:
        full_path = os.path.join(root, rel_path)
        if os.path.exists(full_path):
             fix_specific_file(full_path)
        else:
             print(f"Warning: {full_path} does not exist")

if __name__ == "__main__":
    main()
