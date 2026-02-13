
import os
import re

TARGET_FILES = [
    r"d:\dyler_github\new_copy_090226\src\Component\FavouriteList.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\Frequent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\TimelineViews\BriefsComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\TimelineViews\ReminderComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Component\TimelineViews\StatusReply.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Dialer\ContactDetailCard.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\components\messageComponent.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\Profile\NewProfile\screens\NewFollowUpScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\ContactTab\TopProfileHeader.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\RecentTab\CallHistory.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\StatusTab\StatusListScreen\StatusSearchScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\TimelineTab\BriefsScreen.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\TimelineTab\SuggestionBox.tsx",
    r"d:\dyler_github\new_copy_090226\src\Screens\TabScreens\TimelineTab\SuggestionList.tsx",
]

def fix_file(file_path):
    if not os.path.exists(file_path):
        print(f"Skipping {file_path} (not found)")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    modified = False

    # Regex to check if fontSize is already imported in named imports
    # [^}]* matches any character EXCLUDING '}', including newlines
    font_import_regex = r'import\s+\{[^}]*\bfontSize\b[^}]*\}\s+from'
    
    if 'fontSize.' in content:
        if not re.search(font_import_regex, content):
            print(f"Fixing missing fontSize import in {os.path.basename(file_path)}")
            # Try to find existing Theme import: import { ... } from '.../Theme';
            theme_import_match = re.search(r'(import\s+\{)([^}]*)(\}\s+from\s+[\'"].*Theme[\'"];)', content, re.DOTALL)
            if theme_import_match:
                # Append to existing
                start = theme_import_match.group(1)
                vars = theme_import_match.group(2)
                end = theme_import_match.group(3)
                
                # Check if it ends with comma
                if vars.strip().endswith(','):
                     new_vars = vars + " fontSize,"
                else:
                     new_vars = vars + ", fontSize"
                
                new_import = start + new_vars + end
                content = content.replace(theme_import_match.group(0), new_import)
                modified = True
            else:
                # Add new import.
                # Try to infer path from Colors import
                colors_match = re.search(r'import\s+Colors\s+from\s+[\'"](.*Theme)/Colors[\'"];', content)
                if colors_match:
                     theme_path = colors_match.group(1) # e.g. ../../../Theme
                     # Insert after Colors import
                     new_line = f"\nimport {{ fontSize }} from '{theme_path}';"
                     content = content.replace(colors_match.group(0), colors_match.group(0) + new_line)
                     modified = True
                else:
                    # Fallback: finding any import and guessing
                    # or just finding 'react-native'
                    # Let's try to find 'react-native' import
                    rn_match = re.search(r'import\s+.*from\s+[\'"]react-native[\'"];', content)
                    if rn_match:
                         # Assume depth? No.
                         pass

    # Logic for colors (lowercase)
    colors_import_regex = r'import\s+\{[^}]*\bcolors\b[^}]*\}\s+from'
    if 'colors.' in content:
         if not re.search(colors_import_regex, content):
             print(f"Fixing missing colors import in {os.path.basename(file_path)}")
             theme_import_match = re.search(r'(import\s+\{)([^}]*)(\}\s+from\s+[\'"].*Theme[\'"];)', content, re.DOTALL)
             if theme_import_match:
                start = theme_import_match.group(1)
                vars = theme_import_match.group(2)
                end = theme_import_match.group(3)
                if 'colors' not in vars:
                    if vars.strip().endswith(','):
                        new_vars = vars + " colors,"
                    else:
                        new_vars = vars + ", colors"
                    new_import = start + new_vars + end
                    content = content.replace(theme_import_match.group(0), new_import)
                    modified = True

    # Logic for Colors (Capital)
    if 'Colors.' in content:
         if not re.search(r'import\s+Colors\s+from', content):
             print(f"Fixing missing Colors import in {os.path.basename(file_path)}")
             # Find Theme import to get path
             theme_import_match = re.search(r'import\s+.*from\s+[\'"](.*Theme)[\'"];', content)
             if theme_import_match:
                 theme_path = theme_import_match.group(1)
                 colors_path = theme_path + "/Colors"
                 
                 # Insert after existing Theme import
                 new_line = f"\nimport Colors from '{colors_path}';"
                 content = content.replace(theme_import_match.group(0), theme_import_match.group(0) + new_line)
                 modified = True

    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {os.path.basename(file_path)}")

if __name__ == "__main__":
    for p in TARGET_FILES:
        fix_file(p)
