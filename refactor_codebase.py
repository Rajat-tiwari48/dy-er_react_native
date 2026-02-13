
import os
import re

# Theme Paths
THEME_DIR = 'src/Theme'
COLORS_FILE = 'Colors.tsx'
FONTS_FILE = 'Fonts.tsx'

def load_theme_mappings(project_root):
    colors_map = {}
    fonts_size_map = {}
    fonts_family_map = {}

    # Colors.tsx
    colors_path = os.path.join(project_root, THEME_DIR, COLORS_FILE)
    try:
        with open(colors_path, 'r', encoding='utf-8') as f:
            content = f.read()
            # Matches key: "value" or key: 'value'
            matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
            for key, value in matches:
                if value.startswith('#') or value.startswith('rgb'):
                    colors_map[value] = key
                    # Hex case insensitivity
                    if value.startswith('#'):
                        colors_map[value.lower()] = key
                        colors_map[value.upper()] = key
    except Exception as e:
        print(f"Error reading Colors.tsx: {e}")

    # Fonts.tsx
    fonts_path = os.path.join(project_root, THEME_DIR, FONTS_FILE)
    try:
        with open(fonts_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # Sizes
        size_matches = re.findall(r'(font\d+)\s*:', content)
        for key in size_matches:
            num = key.replace('font', '')
            fonts_size_map[num] = key

        # Families
        # This regex is tricky because we have fontSize object and fontType object.
        # But assume families are long strings like "Manrope-Regular"
        family_matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
        for key, value in family_matches:
             if 'font' not in key: 
                fonts_family_map[value] = key
    except Exception as e:
        print(f"Error reading Fonts.tsx: {e}")

    return colors_map, fonts_size_map, fonts_family_map

def get_relative_import_path(current_file, targeted_file):
    curr_dir = os.path.dirname(current_file)
    rel_path = os.path.relpath(targeted_file, curr_dir)
    # Ensure standard JS import path separators
    rel_path = rel_path.replace('\\', '/')
    if not rel_path.startswith('.'):
        rel_path = './' + rel_path
    # Remove extension
    rel_path = os.path.splitext(rel_path)[0]
    return rel_path

def refactor_file(file_path, project_root, colors_map, fonts_size_map, fonts_family_map):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return

    original_content = content
    modified = False

    # 1. Colors Replacement
    # Matches "#RRGGBB" or '#RRGGBB'
    def color_replacer(match):
        full_match = match.group(0)
        quote = full_match[0]
        val = full_match[1:-1]
        if val in colors_map:
            return f'Colors.{colors_map[val]}'
        return full_match

    content = re.sub(r'["\']#[0-9a-fA-F]{3,8}["\']', color_replacer, content)
    
    # Matches rgb(...) or rgba(...)
    # Note: Regex for balanced parens is hard. Assuming no nested parens in color defs.
    def rgb_replacer(match):
        full_match = match.group(0) # 'rgba(0, 0, 0, 0.5)' inside quotes?
        # Typically checks look for: color: 'rgba(...)'
        # But here we just look for string literals.
        # My regex needs to capture the quote too? 
        # Actually rgb values in code are usually strings: "rgba(0,0,0,0.5)"
        # So same logic as hex.
        val = full_match[1:-1]
        
        # Determine if we have a map key for this value.
        # Value format might differ slightly (spaces).
        # We try exact match first.
        if val in colors_map:
             return f'Colors.{colors_map[val]}'
        
        # Try normalizing spaces?
        # For now, strict match.
        return full_match

    content = re.sub(r'["\']rgba?\([^)]+\)["\']', rgb_replacer, content)


    # 2. Font Sizes
    # fontSize: 12
    def size_replacer(match):
        val = match.group(1)
        if val in fonts_size_map:
            return f'fontSize: fontSize.{fonts_size_map[val]}'
        return match.group(0)
    
    content = re.sub(r'fontSize\s*:\s*(\d+)', size_replacer, content)

    # 3. Font Families
    # fontFamily: "Manrope-Regular"
    def family_replacer(match):
        full_match = match.group(0)
        # full match: fontFamily: "Manrope"
        # group 1: "Manrope"
        val_with_quotes = match.group(1)
        val = val_with_quotes[1:-1]
        
        if val in fonts_family_map:
            return f'fontFamily: fontType.{fonts_family_map[val]}'
        return full_match

    content = re.sub(r'fontFamily\s*:\s*(["\'][^"\']+["\'])', family_replacer, content)

    if content != original_content:
        modified = True
        
        # 4. Check imports
        has_colors = 'Colors.' in content
        has_fontSize = 'fontSize.' in content # careful, heuristic
        has_fontType = 'fontType.' in content

        # We assume if we inserted 'fontSize.font12', we need fontSize import.
        # But we replaced `fontSize: 12` with `fontSize: fontSize.font12`.
        
        colors_import_path = get_relative_import_path(file_path, os.path.join(project_root, THEME_DIR, COLORS_FILE))
        fonts_import_path = get_relative_import_path(file_path, os.path.join(project_root, THEME_DIR, FONTS_FILE))
        
        lines = content.split('\n')
        last_import_idx = -1
        for i, line in enumerate(lines):
            if line.strip().startswith('import '):
                last_import_idx = i
        
        imports_to_add = []
        
        # Colors Import
        if has_colors:
            if 'import Colors from' not in content and f'import Colors from "{colors_import_path}"' not in content:
                 # Check if partial import?
                 # Theme exports default for Colors.tsx
                 imports_to_add.append(f'import Colors from "{colors_import_path}";')

        # Fonts Import
        fonts_imports = []
        if has_fontSize and 'fontSize' not in content.split('import')[0]: # messy check
             # If we haven't imported fontSize from proper path
             if f'from "{fonts_import_path}"' not in content:
                 fonts_imports.append('fontSize')
             elif 'fontSize' not in content: # heuristic
                 # existing import might not have it
                 pass 
                 
        if has_fontType:
             if f'from "{fonts_import_path}"' not in content:
                 fonts_imports.append('fontType')
        
        # Consolidate Fonts import
        if fonts_imports:
             # Check if fonts_import_path is already imported
             # This is getting complicated to patch existing import line.
             # Easier to just add new line and let linter fix specific duplicates if any.
             # or append.
             imports_to_add.append(f'import {{ {", ".join(fonts_imports)} }} from "{fonts_import_path}";')

        if imports_to_add:
            if last_import_idx != -1:
                lines[last_import_idx+1:last_import_idx+1] = imports_to_add
            else:
                lines[0:0] = imports_to_add
            content = '\n'.join(lines)

        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Refactored {file_path}")

def main():
    project_root = r"d:\dyler_github\new_copy_090226"
    colors_map, fonts_size_map, fonts_family_map = load_theme_mappings(project_root)
    
    # Files to ignore
    ignore_files = ['Colors.tsx', 'Fonts.tsx', 'Constants.tsx', 'analyze_theme_usage.py', 'plan_helper.py', 'apply_theme_updates.py', 'test_mappings.py', 'refactor_codebase.py', 'generate_theme_updates.py']
    
    for root, dirs, files in os.walk(os.path.join(project_root, 'src')):
        for file in files:
            if file in ignore_files:
                continue
            if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.js') or file.endswith('.jsx'):
                file_path = os.path.join(root, file)
                # Don't refactor the Theme definition files themselves!
                if 'src\\Theme' in file_path and (file == 'Colors.tsx' or file == 'Fonts.tsx'):
                    continue
                    
                refactor_file(file_path, project_root, colors_map, fonts_size_map, fonts_family_map)

if __name__ == "__main__":
    main()
