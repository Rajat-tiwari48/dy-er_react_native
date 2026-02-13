
import os
import re

# Directory to scan
ROOT_DIR = r"d:\dyler_github\new_copy_090226\src"

# Theme definitions (manually extracted from Fonts.tsx and inferred from Colors.tsx if needed, but let's assume standard keys)
# Actually, let's read Fonts.tsx to get the keys dynamically
FONTS_FILE = r"d:\dyler_github\new_copy_090226\src\Theme\Fonts.tsx"
COLORS_FILE = r"d:\dyler_github\new_copy_090226\src\Theme\Colors.tsx"

def get_valid_font_keys():
    keys = set()
    try:
        with open(FONTS_FILE, 'r', encoding='utf-8') as f:
            content = f.read()
            # extract fontSize object keys
            # export const fontSize={...}
            match = re.search(r'export const fontSize\s*=\s*{([^}]+)}', content, re.DOTALL)
            if match:
                block = match.group(1)
                # find keys:  key : value
                for line in block.split('\n'):
                    k_match = re.search(r'^\s*(\w+)\s*:', line)
                    if k_match:
                        keys.add(k_match.group(1))
            
            # extract fontType object keys
            match2 = re.search(r'export const fontType\s*=\s*{([^}]+)}', content, re.DOTALL)
            if match2:
                block = match2.group(1)
                for line in block.split('\n'):
                    k_match = re.search(r'^\s*(\w+)\s*:', line)
                    if k_match:
                        keys.add(k_match.group(1))
    except Exception as e:
        print(f"Error reading Fonts.tsx: {e}")
    return keys

valid_font_keys = get_valid_font_keys()

def check_file(file_path):
    issues = []
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except:
        return []

    in_import_block = False
    
    for i, line in enumerate(lines):
        line_num = i + 1
        stripped = line.strip()
        
        # Ignore comments
        if stripped.startswith('//') or stripped.startswith('/*') or stripped.startswith('*'):
            continue

        # Check for nested import (BEFORE updating state for current line)
        if in_import_block and stripped.startswith('import '):
             issues.append(f"Line {line_num}: Nested import detected")

        # Update state - more robust check
        # Any line that has 'import' and '{' but not '}' ?
        # Or just any line that ends with '{' or ',' inside an import block?
        
        # Start of block:
        # 1. "import {"
        # 2. "import Default, {"
        if stripped.startswith('import ') and '{' in stripped and '}' not in stripped:
            in_import_block = True
        
        # End of block:
        elif in_import_block and '}' in stripped:
            in_import_block = False
        
        # check for invalid fontSize usage
        matches = re.finditer(r'fontSize\.(font[0-9\.]+)', line)
        for m in matches:
            key = m.group(1)
            if key not in valid_font_keys:
                 issues.append(f"Line {line_num}: Invalid fontSize key '{key}'")

        # Check for missing imports (naive check)
        # If line uses 'fontSize.font' but 'fontSize' is not imported? 
        # This is hard to do line-by-line. We need file-level analysis.
    

    # File-level checks
    content = ''.join(lines)
    


    # File-level checks
    # Strip comments to avoid false positives/negatives in import detection
    clean_lines = [line for line in lines if not line.strip().startswith('//')]
    content = ''.join(clean_lines)
    
    # Helper to check for usage vs import
    def check_usage_import(usage_triggers, import_name, report_msg):
        # usage_triggers: list of strings that imply usage (e.g. ['fontSize.'])
        # import_name: the variable name to check imports for
        
        is_used = False
        for trigger in usage_triggers:
            if trigger in content:
                is_used = True
                break
        
        if is_used:
            # Robust import check
            # Matches: import { ... name ... } from
            has_named = re.search(r'import\s+\{[^}]*\b' + import_name + r'\b[^}]*\}\s+from', content, re.DOTALL)
            # Matches: import name from (default)
            has_default = re.search(r'import\s+\b' + import_name + r'\b\s+from', content)
            
            if not has_named and not has_default:
                 issues.append(report_msg)

    check_usage_import(['fontSize.'], 'fontSize', "File uses 'fontSize' but it matches no import statement.")
    check_usage_import(['fontType.'], 'fontType', "File uses 'fontType' but it matches no import statement.")
    check_usage_import(['matrics.'], 'matrics', "File uses 'matrics' but it matches no import statement.")
    check_usage_import(['Icons.'], 'Icons', "File uses 'Icons' but it matches no import statement.")

    # Colors is special case (capital and lowercase)
    if 'colors.' in content or 'Colors.' in content:
         has_colors = re.search(r'import\s+.*[Cc]olors', content) # Naive check usually enough for existence
         
         has_named_colors = re.search(r'import\s+\{[^}]*\bcolors\b[^}]*\}\s+from', content, re.DOTALL)
         has_default_colors = re.search(r'import\s+[Cc]olors\s+from', content)
         
         # Also check specific "import Colors from .../Colors"
         has_direct_colors = re.search(r'import\s+Colors\s+from\s+[\'"].*Colors[\'"]', content)
         
         if not has_named_colors and not has_default_colors and not has_direct_colors:
             issues.append("File uses 'Colors'/'colors' but it matches no import statement.")

    return issues

    return issues


def main():
    print("Starting Comprehensive Validation...")
    print(f"Loaded {len(valid_font_keys)} valid font keys.")
    
    output_lines = []
    output_lines.append("Starting Comprehensive Validation...")
    output_lines.append(f"Loaded {len(valid_font_keys)} valid font keys.")

    has_errors = False
    for root, dirs, files in os.walk(ROOT_DIR):
        for file in files:
            if file.lower().endswith(('.tsx', '.jsx', '.js', '.ts')):
                path = os.path.join(root, file)
                issues = check_file(path)
                if issues:
                    msg = f"\nIssues in {os.path.basename(path)}:"
                    print(msg)
                    output_lines.append(msg)
                    for issue in issues:
                        print(f"  {issue}")
                        output_lines.append(f"  {issue}")
                    has_errors = True
    
    if not has_errors:
        print("\nNo issues found! Project is clean.")
        output_lines.append("\nNo issues found! Project is clean.")
    else:
        print("\nScan complete. Please fix reported issues.")
        output_lines.append("\nScan complete. Please fix reported issues.")

    with open("validation_report.txt", "w", encoding="utf-8") as f:
        f.write('\n'.join(output_lines))

if __name__ == "__main__":
    main()
