import os
for f in os.listdir('src/pages'):
    if f.endswith('.jsx'):
        p = os.path.join('src/pages', f)
        with open(p, 'r', encoding='utf-8') as file:
            content = file.read()
        
        content = content.replace('<div>\n      </header>\n<main', '<div>\n<main')
        content = content.replace('<div>\n      </header>\n<header', '<div>\n<header')
        content = content.replace('<div>\n      </header>\n<section', '<div>\n<section')
        content = content.replace('<div>\n</header>\n', '<div>\n')
        content = content.replace('<div>\n      </header>\n', '<div>\n')
        
        with open(p, 'w', encoding='utf-8') as file:
            file.write(content)
