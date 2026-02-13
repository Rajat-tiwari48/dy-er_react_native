
import json
import re

def rgb_to_hex(r, g, b):
    return "#{:02x}{:02x}{:02x}".format(int(r), int(g), int(b))

def process_analysis():
    with open('plan_report.json', 'r', encoding='utf-8') as f:
        report = json.load(f)

    new_hex = report['all_new_hex']
    new_rgb = report['all_new_rgb']
    missing_sizes = report['missing_font_sizes']
    missing_families = report['missing_font_families']

    # Generate Colors.tsx content to append
    color_lines = []
    
    for hex_code in new_hex:
        # Sanitize hex code
        safe_hex = hex_code.replace('#', '')
        # Check if it's a valid hex (sometimes regex picks up weird stuff)
        if len(safe_hex) in [3, 4, 6, 8]:
             name = f"hex_{safe_hex}"
             color_lines.append(f'    {name}: "{hex_code}",')

    for rgb in new_rgb:
        # Sanitize rgb string for variable name
        # rgb(0, 0, 0) -> rgb_0_0_0
        # rgba(0, 0, 0, 0.5) -> rgba_0_0_0_05
        
        # Simple extraction
        nums = re.findall(r'[\d.]+', rgb)
        safe_name = "_".join(nums).replace('.', '')
        prefix = "rgba" if "rgba" in rgb else "rgb"
        name = f"{prefix}_{safe_name}"
        color_lines.append(f'    {name}: "{rgb}",')

    # Generate Fonts.tsx content to append
    # Font Sizes
    font_size_lines = []
    for size in missing_sizes:
        # Heuristic: match the existing pattern 
        # font12 : matrics.screenWidth * 2.9 / 100
        # 12 / 3.75 = 3.2
        # So factor = size / 3.75
        try:
            val = float(size)
            factor = val / 3.75
            font_size_lines.append(f'    font{size} : matrics.screenWidth * {factor:.2f} / 100,')
        except:
            pass
            
    # Font Families
    font_family_lines = []
    for family in missing_families:
        # sanitize
        safe_name = re.sub(r'[^a-zA-Z0-9]', '_', family)
        font_family_lines.append(f'    {safe_name}: "{family}",')

    return color_lines, font_size_lines, font_family_lines

if __name__ == "__main__":
    cl, fsl, ffl = process_analysis()
    
    with open('new_colors.txt', 'w', encoding='utf-8') as f:
        f.write('\n'.join(cl))
        
    with open('new_font_sizes.txt', 'w', encoding='utf-8') as f:
        f.write('\n'.join(fsl))
        
    with open('new_font_families.txt', 'w', encoding='utf-8') as f:
        f.write('\n'.join(ffl))
    
    print("Files generated.")
