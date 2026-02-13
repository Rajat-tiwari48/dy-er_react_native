
import os
import re
import json

def analyze_directory(directory):
    hex_colors = set()
    rgb_colors = set()
    font_sizes = set()
    font_families = set()

    # Regex patterns
    hex_pattern = re.compile(r'#[0-9a-fA-F]{3,8}')
    rgb_pattern = re.compile(r'rgba?\([\d\s,.]+\)')
    font_size_pattern = re.compile(r'fontSize\s*:\s*(\d+)')
    font_family_pattern = re.compile(r'fontFamily\s*:\s*[\'"]([^\'"]+)[\'"]')

    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.js') or file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                        
                        # Find all matches
                        hex_colors.update(hex_pattern.findall(content))
                        rgb_colors.update(rgb_pattern.findall(content))
                        font_sizes.update(font_size_pattern.findall(content))
                        font_families.update(font_family_pattern.findall(content))
                except Exception as e:
                    print(f"Error reading {filepath}: {e}")

    return {
        "hex_colors": sorted(list(hex_colors)),
        "rgb_colors": sorted(list(rgb_colors)),
        "font_sizes": sorted(list(font_sizes), key=lambda x: int(x)),
        "font_families": sorted(list(font_families))
    }

if __name__ == "__main__":
    result = analyze_directory(r"d:\dyler_github\new_copy_090226\src")
    with open('analysis_result.json', 'w', encoding='utf-8') as f:
        json.dump(result, f, indent=2)
    print("Analysis complete. Results written to analysis_result.json")
