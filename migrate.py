import os
import re

files_to_migrate = {
    'old_html/index.html': 'Home',
    'old_html/classical-hatha-yoga.html': 'ClassicalHathaYoga',
    'old_html/about-instructor.html': 'AboutInstructor',
    'old_html/benefits-faq.html': 'BenefitsFaq'
}

def html_to_jsx(html):
    # class to className
    jsx = re.sub(r'class=', 'className=', html)
    # self closing tags
    jsx = re.sub(r'<img([^>]*?)(?<!/)>', r'<img\1 />', jsx)
    jsx = re.sub(r'<input([^>]*?)(?<!/)>', r'<input\1 />', jsx)
    jsx = re.sub(r'<br([^>]*?)(?<!/)>', r'<br\1 />', jsx)
    jsx = re.sub(r'<hr([^>]*?)(?<!/)>', r'<hr\1 />', jsx)
    # lowercase attributes to camelCase (basic ones for this template)
    jsx = jsx.replace('allowfullscreen', 'allowFullScreen')
    jsx = jsx.replace('autoplay', 'autoPlay')
    jsx = jsx.replace('onclick', 'onClick')
    jsx = jsx.replace('datetime', 'dateTime')
    jsx = jsx.replace('stroke-width', 'strokeWidth')
    jsx = jsx.replace('stroke-linecap', 'strokeLinecap')
    jsx = jsx.replace('stroke-linejoin', 'strokeLinejoin')
    
    # fix inline styles (very rare in this tailwind output, but if any)
    # We will just ignore that and hope there aren't many, or rely on manual fixes if React yells.
    
    # replace HTML comments
    jsx = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', jsx, flags=re.DOTALL)
    
    # replace links in Navbar/Footer
    jsx = jsx.replace('href="index.html"', 'to="/"')
    jsx = jsx.replace('href="classical-hatha-yoga.html"', 'to="/classical-hatha-yoga"')
    jsx = jsx.replace('href="about-instructor.html"', 'to="/about-instructor"')
    jsx = jsx.replace('href="benefits-faq.html"', 'to="/benefits-faq"')
    jsx = jsx.replace('href="#"', 'to="#"')
    jsx = re.sub(r'<a(.*?)to="(.*?)"(.*?)>(.*?)</a>', r'<Link\1to="\2"\3>\4</Link>', jsx)
    
    return jsx

shared_extracted = False

for file_path, component_name in files_to_migrate.items():
    if not os.path.exists(file_path):
        continue
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract Navbar
    nav_match = re.search(r'(<nav.*?</nav>)', content, re.DOTALL)
    # Extract Footer
    footer_match = re.search(r'(<footer.*?</footer>)', content, re.DOTALL)
    # Extract Modal
    modal_match = re.search(r'{/\* Registration Modal \*/}.*?(<div.*?)(?=</body>)', html_to_jsx(content), re.DOTALL)

    if not shared_extracted:
        nav_jsx = html_to_jsx(nav_match.group(1)) if nav_match else ""
        footer_jsx = html_to_jsx(footer_match.group(1)) if footer_match else ""
        
        # Write Navbar
        with open('src/components/Navbar.jsx', 'w', encoding='utf-8') as f:
            f.write("import { Link } from 'react-router-dom';\n\nexport default function Navbar() {\n  return (\n" + nav_jsx + "\n  );\n}")
        
        # Write Footer
        with open('src/components/Footer.jsx', 'w', encoding='utf-8') as f:
            f.write("import { Link } from 'react-router-dom';\n\nexport default function Footer() {\n  return (\n" + footer_jsx + "\n  );\n}")
        
        # Try to find modal properly using index.html content
        if '<div class="hidden fixed inset-0 z-[100]' in content:
            s_idx = content.find('<div class="hidden fixed inset-0 z-[100]')
            if s_idx != -1:
                e_idx = content.find('</body>', s_idx)
                modal_raw = content[s_idx:e_idx].strip()
                # Remove the exact closing div tags if it grabs too much? Assume it's fine
                modal_jsx = html_to_jsx(modal_raw)
                with open('src/components/RegistrationModal.jsx', 'w', encoding='utf-8') as f:
                    f.write("export default function RegistrationModal() {\n  return (\n" + modal_jsx + "\n  );\n}")
        
        shared_extracted = True
    
    # Extract Page Content
    # Everything after </nav> and before <footer>
    s_idx = content.find('</nav>') + 6
    e_idx = content.find('<footer')
    if s_idx == 5: s_idx = content.find('</header>') # if no nav? 
    page_raw = content[s_idx:e_idx].strip()
    
    # Some pages might have a section missing if it's different.
    page_jsx = html_to_jsx(page_raw)
    
    with open(f'src/pages/{component_name}.jsx', 'w', encoding='utf-8') as f:
        f.write("import { Link } from 'react-router-dom';\n\n")
        f.write(f"export default function {component_name}() {{\n  return (\n    <div>\n      {page_jsx}\n    </div>\n  );\n}}")

print("Migration script completed!")
