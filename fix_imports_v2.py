
import os
import re

def fix_imports(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return

    # Normalize content for easy regex (optional, but let's stick to raw content)
    
    # 1. Find all symbols imported from the main Theme file
    # Pattern: import { ... } from '.../Theme' or ".../Theme"
    # We exclude /Theme/Fonts and /Theme/Colors
    
    # Regex explanation:
    # import\s+          : match 'import '
    # \{([\s\S]*?)\}     : match content inside { }, non-greedy, across lines
    # \s+from\s+         : match ' from '
    # ['"]([^'"]+)['"]   : match the path
    
    import_pattern = re.compile(r'import\s+\{([\s\S]*?)\}\s+from\s+[\'"]([^"\']+)[\'"]')
    
    theme_symbols = set()
    
    for match in import_pattern.finditer(content):
        symbols_block = match.group(1)
        path = match.group(2)
        
        # Check if path ends with /Theme or is just Theme
        if path.endswith('/Theme') or path == 'Theme':
            # This is the main theme import
            # extract symbols
            # Remove comments?
            clean_block = re.sub(r'//.*', '', symbols_block) # remove inline comments
            clean_block = re.sub(r'/\*.*?\*/', '', clean_block, flags=re.DOTALL) # remove block comments
            
            symbols = [s.strip() for s in clean_block.replace('\n', ',').split(',')]
            for s in symbols:
                if s: theme_symbols.add(s)

    if not theme_symbols:
        return

    print(f"Checking {file_path}")
    print(f"  Found Theme symbols: {theme_symbols}")
    
    # 2. Find imports from Theme/Fonts and remove duplicates
    # We need to replace the import statement.
    
    def replace_fonts_import(match):
        symbols_block = match.group(1)
        path = match.group(2)
        
        if path.endswith('/Theme/Fonts'):
             # This is a Fonts import
            clean_block = re.sub(r'//.*', '', symbols_block)
            clean_block = re.sub(r'/\*.*?\*/', '', clean_block, flags=re.DOTALL)
            
            symbols = [s.strip() for s in clean_block.replace('\n', ',').split(',')]
            kept_symbols = []
            removed = []
            for s in symbols:
                if not s: continue
                if s in theme_symbols:
                    removed.append(s)
                else:
                    kept_symbols.append(s)
            
            if removed:
                print(f"  Removing duplicates: {removed}")
                if not kept_symbols:
                    return '' # Remove the whole import
                else:
                    return f'import {{ {", ".join(kept_symbols)} }} from "{path}"'
        
        return match.group(0)

    new_content = import_pattern.sub(replace_fonts_import, content)
    
    # Clean up empty lines left by removed imports?
    # The replacement returns '' which might leave a blank line if it was on its own line.
    # But usually it leaves the newline char at the end of the previous line.
    
    if new_content != content:
        # Check if we left double semicolons or weird spacing?
        # The regex match consumes the import ... from ... string.
        # It does NOT consume the trailing semicolon if it's there?
        # My regex `['"]([^'"]+)['"]` ends at the quote.
        # So the semicolon remains.
        # If I return '', the semicolon remains: `;` 
        # I should probably consume the semicolon in the regex if possible, or handle it.
        
        # Improved regex to capture optional semicolon
        import_stmt_pattern = re.compile(r'import\s+\{([\s\S]*?)\}\s+from\s+[\'"]([^"\']+)[\'"];?')
        
        def replace_fonts_import_full(match):
            symbols_block = match.group(1)
            path = match.group(2)
            
            if path.endswith('/Theme/Fonts'):
                clean_block = re.sub(r'//.*', '', symbols_block)
                clean_block = re.sub(r'/\*.*?\*/', '', clean_block, flags=re.DOTALL)
                
                symbols = [s.strip() for s in clean_block.replace('\n', ',').split(',')]
                kept_symbols = []
                removed = []
                for s in symbols:
                    if not s: continue
                    if s in theme_symbols:
                        removed.append(s)
                    else:
                        kept_symbols.append(s)
                
                if removed:
                    print(f"  Removing duplicates: {removed}")
                    if not kept_symbols:
                        return '' # Remove lines
                    else:
                        return f'import {{ {", ".join(kept_symbols)} }} from "{path}";'
            
            return match.group(0)

        new_content = import_stmt_pattern.sub(replace_fonts_import_full, content)
        
        # Remove extra newlines created by deletion
        new_content = re.sub(r'\n\s*\n', '\n\n', new_content)
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed {file_path}")

def main():
    root_dir = r"d:\dyler_github\new_copy_090226\src"
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.js') or file.endswith('.jsx'):
                fix_imports(os.path.join(root, file))

if __name__ == "__main__":
    main()
