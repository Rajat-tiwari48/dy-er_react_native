
import os

def apply_updates():
    # Update Colors.tsx
    with open('new_colors.txt', 'r', encoding='utf-8') as f:
        new_colors = f.read()
    
    colors_path = r'src/Theme/Colors.tsx'
    with open(colors_path, 'r', encoding='utf-8') as f:
        colors_content = f.read()
    
    # Insert before the last closing brace of the colors object
    # The file ends with "}\n\nexport default colors" roughly
    # We look for the last property or just the indentation of the closing brace?
    # Let's find "f5:"#F5F5F5"," and append after it.
    
    if 'f5:"#F5F5F5",' in colors_content:
        colors_content = colors_content.replace('f5:"#F5F5F5",', 'f5:"#F5F5F5",\n' + new_colors)
        with open(colors_path, 'w', encoding='utf-8') as f:
            f.write(colors_content)
        print("Updated Colors.tsx")
    else:
        print("Could not find insertion point in Colors.tsx")

    # Update Fonts.tsx - Sizes
    with open('new_font_sizes.txt', 'r', encoding='utf-8') as f:
        new_sizes = f.read()
        
    fonts_path = r'src/Theme/Fonts.tsx'
    with open(fonts_path, 'r', encoding='utf-8') as f:
        fonts_content = f.read()
        
    if 'font36 : matrics.screenWidth * 8.7 / 100,' in fonts_content:
        fonts_content = fonts_content.replace('font36 : matrics.screenWidth * 8.7 / 100,', 'font36 : matrics.screenWidth * 8.7 / 100,\n' + new_sizes)
    else:
        print("Could not find size insertion point in Fonts.tsx")

    # Update Fonts.tsx - Families
    with open('new_font_families.txt', 'r', encoding='utf-8') as f:
        new_families = f.read()
        
    if 'manrope_semibold:"Manrope-SemiBold",' in fonts_content:
        fonts_content = fonts_content.replace('manrope_semibold:"Manrope-SemiBold",', 'manrope_semibold:"Manrope-SemiBold",\n' + new_families)
    else:
        print("Could not find family insertion point in Fonts.tsx")
        
    with open(fonts_path, 'w', encoding='utf-8') as f:
        f.write(fonts_content)
    print("Updated Fonts.tsx")

if __name__ == "__main__":
    apply_updates()
