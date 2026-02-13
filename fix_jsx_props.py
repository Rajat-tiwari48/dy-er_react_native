
import os
import re

# Directory to scan
ROOT_DIR = r"d:\dyler_github\new_copy_090226\src"

def fix_jsx_props(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return

    # Regex to find unbraced Color props
    # Pattern:  prop=Colors.key  (where prop is word chars, and there are no existing braces or quotes)
    # capture group 1: prop name (and =)
    # capture group 2: Colors.key
    # We want to replace with: prop={Colors.key}
    
    # Matches:  someProp=Colors.hex_123
    # Ignored: someProp={Colors.hex_123}
    # Ignored: someProp="Colors.hex_123" (unlikely but safe)
    
    pattern = r'([a-zA-Z0-9_]+)=(Colors\.[a-zA-Z0-9_]+)(?![}])'
    
    # We need to be careful not to double brace if braces exist but regex missed it (e.g. spaces)
    # Better pattern: lookbehind? No, just match strict.
    
    # Let's iterate line by line to be safer and avoid multiline regex complexity
    lines = content.split('\n')
    new_lines = []
    modified = False


    for line in lines:
        if 'Colors.' in line and '=' in line:
            # We want to use re.sub only on the matched parts
            # But re.sub takes a pattern and replacement
            
            # The pattern provided earlier is correct: ([a-zA-Z0-9_]+)=(Colors\.[a-zA-Z0-9_]+)
            # This captures key=Colors.value
            
            # Use re.sub with a lambda or function
            # The replacement string can use backreferences: r'\1={\2}'
            
            new_line = re.sub(pattern, r'\1={\2}', line)
            
            if new_line != line:
                modified = True
                new_lines.append(new_line)
            else:
                new_lines.append(line)
        else:
            new_lines.append(line)


    if modified:
        print(f"Updating {file_path}")
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(new_lines))

def main():
    print("Starting JSX Property Fix...")
    for root, dirs, files in os.walk(ROOT_DIR):
        for file in files:
            if file.lower().endswith(('.tsx', '.jsx', '.js')):
                fix_jsx_props(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
