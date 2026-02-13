
import os
import re

# Files to process based on validation report (plus others if we want to be safe)
TARGET_FILES = [
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\FavouriteList\FavouriteList.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\Frequent\Frequent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\BriefsComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\ReminderComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\StatusReply.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\ContactDetailCard.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\messageComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\screens\MessageScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\screens\NewFollowUpScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\TopProfileHeader.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\CallHistory\CallHistory.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\StatusSearchScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\BriefsScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\SuggestionBox.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\SuggestionList.tsx",
]

def fix_file(file_path):
    if not os.path.exists(file_path):
        print(f"Skipping {file_path} (not found)")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    modified = False

    # Check for fontSize usage
    if 'fontSize.' in content:
        # Check if imported (robust check)
        has_import = re.search(r'import\s+.*fontSize', content)
        if not has_import:
            print(f"Fixing missing fontSize import in {os.path.basename(file_path)}")
            # Strategy: Find existing import from 'Theme' or add new one
            # Try to find: import { ... } from '.../Theme';
            theme_import_match = re.search(r'import\s+\{([^}]*)\}\s+from\s+[\'"](.*Theme)[\'"];', content)
            if theme_import_match:
                # Append to existing
                existing_vars = theme_import_match.group(1)
                path = theme_import_match.group(2)
                # Avoid duplicates inside the block
                if 'fontSize' not in existing_vars:
                   new_import = f"import {{{existing_vars.strip()}, fontSize}} from '{path}';"
                   content = content.replace(theme_import_match.group(0), new_import)
                   modified = True
            else:
                # Add new import. Determine relative path depth.
                # Just assuming typical depth or find 'react-native' import and add after it.
                # Actually, many files are deep. Let's try to find ANY Theme import (default or named)
                # or just add it.
                # Finding where Colors is imported might help.
                colors_match = re.search(r'import\s+Colors\s+from\s+[\'"](.*Theme/Colors)[\'"];', content)
                if colors_match:
                     # e.g. ../../../Theme/Colors
                     colors_path = colors_match.group(1)
                     theme_path = colors_path.replace('/Colors', '')
                     new_line = f"import {{ fontSize }} from '{theme_path}';\n"
                     content = colors_match.group(0) + "\n" + new_line + content.replace(colors_match.group(0), "") # Insert after?
                     # Simpler: Insert after last import
                     last_import = list(re.finditer(r'^import\s+.*$', content, re.MULTILINE))[-1]
                     if last_import:
                         # We need to construct the path relative to the file
                         # BUT determining relative path programmatically is hard without known root.
                         # HACK: Use the path from Colors if found, else guess.
                         if 'Theme/Colors' in content:
                             # Extract path prefix from Colors import
                             prefix = re.search(r'[\'"](.*)Theme/Colors[\'"]', content)
                             if prefix:
                                 theme_path = prefix.group(1) + "Theme"
                                 insert_pos = last_import.end()
                                 content = content[:insert_pos] + f"\nimport {{ fontSize }} from '{theme_path}';" + content[insert_pos:]
                                 modified = True

    # Check for Colors usage (colors. or Colors.)
    # Note: 'colors' (lowercase) usually from named import, 'Colors' (Capital) from default import
    if 'colors.' in content:
         if not re.search(r'import\s+.*colors', content):
            print(f"Fixing missing colors (lowercase) import in {os.path.basename(file_path)}")
            # Similar logic to fontSize
            # Add to existing named import if possible
            theme_import_match = re.search(r'import\s+\{([^}]*)\}\s+from\s+[\'"](.*Theme)[\'"];', content)
            if theme_import_match:
                existing_vars = theme_import_match.group(1)
                path = theme_import_match.group(2)
                if 'colors' not in existing_vars:
                   new_import = f"import {{{existing_vars.strip()}, colors}} from '{path}';"
                   content = content.replace(theme_import_match.group(0), new_import)
                   modified = True

    if 'Colors.' in content:
         if not re.search(r'import\s+Colors', content):
             print(f"Fixing missing Colors (Capital) import in {os.path.basename(file_path)}")
             # Usually: import Colors from '.../Theme/Colors';
             # Try to infer path from 'Theme' import
             theme_import_match = re.search(r'import\s+.*from\s+[\'"](.*Theme)[\'"];', content)
             if theme_import_match:
                 theme_path = theme_import_match.group(1)
                 colors_path = theme_path + "/Colors"
                 last_import = list(re.finditer(r'^import\s+.*$', content, re.MULTILINE))[-1]
                 if last_import:
                      insert_pos = last_import.end()
                      content = content[:insert_pos] + f"\nimport Colors from '{colors_path}';" + content[insert_pos:]
                      modified = True

    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {os.path.basename(file_path)}")

if __name__ == "__main__":
    for p in TARGET_FILES:
        fix_file(p)
