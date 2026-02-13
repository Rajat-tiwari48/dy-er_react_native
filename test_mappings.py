
import re
import os

def load_theme_mappings(project_root):
    colors_map = {}
    fonts_size_map = {}
    fonts_family_map = {}

    # Colors.tsx
    colors_path = os.path.join(project_root, 'src', 'Theme', 'Colors.tsx')
    try:
        with open(colors_path, 'r', encoding='utf-8') as f:
            content = f.read()
            # Matches key: "value" or key: 'value'
            matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
            for key, value in matches:
                # Store lower case value for case-insensitive hex matching if needed? 
                # Hex usually case insensitive in CSS. But JS strings are sensitive.
                # However #FFF and #fff are same color.
                # We should normalize keys.
                colors_map[value] = key
                if value.startswith('#'):
                    colors_map[value.lower()] = key
                    colors_map[value.upper()] = key
    except Exception as e:
        print(f"Error reading Colors.tsx: {e}")

    # Fonts.tsx
    fonts_path = os.path.join(project_root, 'src', 'Theme', 'Fonts.tsx')
    try:
        with open(fonts_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # Sizes: fontX : value
        # Pattern: font\d+ : ...
        # We need to compute the VALUE to map back from hardcoded numbers.
        # But we only replaced existing numbers with `fontSize.fontX`.
        # The script should map "12" -> "font12".
        # We can extract the key `font12` and the comment `//12`? Or parse the calculation?
        # My updated file has:
        # font12 : matrics.screenWidth * 2.9 / 100,
        # And I added:
        # font9 : matrics.screenWidth * 2.40 / 100,
        
        # So I can just rely on the 'fontX' naming convention!
        # If I see `fontSize: 12`, I map it to `font12`.
        # I check if `font12` exists in the file.
        # So I just need a set of available font sizes.
        
        size_keys = re.findall(r'(font\d+)\s*:', content)
        for key in size_keys:
            # key is "font12"
            num_part = key.replace('font', '')
            fonts_size_map[num_part] = key # "12" -> "font12"

        # Families: key: "Value" inside fontType
        # We need to be careful not to mix with other exports if any.
        # But assuming unique strings for families.
        family_matches = re.findall(r'(\w+)\s*:\s*["\']([^"\']+)["\']', content)
        for key, value in family_matches:
            if "font" not in key: # excluding fontSize items if regex matched them
                fonts_family_map[value] = key
                
    except Exception as e:
        print(f"Error reading Fonts.tsx: {e}")

    return colors_map, fonts_size_map, fonts_family_map

if __name__ == "__main__":
    c, fs, ff = load_theme_mappings(r"d:\dyler_github\new_copy_090226")
    print(f"Loaded {len(c)} colors, {len(fs)} font sizes, {len(ff)} font families.")
