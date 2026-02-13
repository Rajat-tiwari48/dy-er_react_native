
import json
import re

def parse_colors_tsx(file_path):
    existing_colors = {}
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
        for name, value in matches:
            existing_colors[value.lower()] = name
    return existing_colors

def parse_fonts_tsx(file_path):
    existing_sizes = {}
    existing_families = {}
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        # This is a rough parse, heavily dependent on the file structure
        size_matches = re.findall(r'(font\d+)\s*:', content)
        for match in size_matches:
            # Extract number from fontXX
            num = match.replace('font', '')
            try:
                existing_sizes[int(num)] = match
            except:
                pass
            
        family_matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
        for name, value in family_matches:
            if "font" not in name: # naive filter
                existing_families[value.lower()] = name
    return existing_sizes, existing_families

def main():
    with open('analysis_result.json', 'r', encoding='utf-8') as f:
        analysis = json.load(f)

    existing_colors = parse_colors_tsx(r"d:\dyler_github\new_copy_090226\src\Theme\Colors.tsx")
    existing_font_sizes, existing_font_families = parse_fonts_tsx(r"d:\dyler_github\new_copy_090226\src\Theme\Fonts.tsx")

    new_hex_colors = []
    for color in analysis['hex_colors']:
        if color.lower() not in existing_colors:
            new_hex_colors.append(color)

    new_rgb_colors = []
    for color in analysis['rgb_colors']:
         if color.lower() not in existing_colors: # unlikely to match exact string format but good check
            new_rgb_colors.append(color)

    missing_font_sizes = []
    for size in analysis['font_sizes']:
        try:
            if int(size) not in existing_font_sizes:
                missing_font_sizes.append(size)
        except:
            pass

    missing_font_families = []
    for family in analysis['font_families']:
        if family.lower() not in existing_font_families:
            missing_font_families.append(family)

    report = {
        "new_hex_colors_count": len(new_hex_colors),
        "new_rgb_colors_count": len(new_rgb_colors),
        "missing_font_sizes": missing_font_sizes,
        "missing_font_families": missing_font_families,
        "all_new_hex": new_hex_colors,
        "all_new_rgb": new_rgb_colors
    }
    
    with open('plan_report.json', 'w', encoding='utf-8') as f:
        json.dump(report, f, indent=2)
    print("Report written to plan_report.json")

if __name__ == "__main__":
    main()
