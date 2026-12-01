"""Rewrite the CV DOCX in place, reusing its own styles and bullet numbering.

Run with `pnpm run cv` (needs python-docx: `pip install python-docx`).
"""
import copy
import sys
from pathlib import Path

import docx
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

PATH = sys.argv[1] if len(sys.argv) > 1 else str(
    Path(__file__).resolve().parent.parent / 'public' / 'CHESTER AGSAMOSAM CV.docx'
)
ACCENT = RGBColor(0x0B, 0x6A, 0xA8)
MUTE = RGBColor(0x6B, 0x72, 0x80)

d = docx.Document(PATH)
section = d.sections[0]
for side in ('left_margin', 'right_margin', 'top_margin', 'bottom_margin'):
    setattr(section, side, Inches(0.75))
text_width = section.page_width - section.left_margin - section.right_margin

# Keep a bullet paragraph's properties (numId 4) to clone for every bullet.
bullet_ppr = next(
    copy.deepcopy(p._p.pPr)
    for p in d.paragraphs
    if p._p.pPr is not None and p._p.pPr.numPr is not None
)

body = d.element.body
for child in list(body):
    if child.tag != qn('w:sectPr'):
        body.remove(child)

for name in ('Heading 2', 'Heading 3'):
    d.styles[name].font.color.rgb = ACCENT if name == 'Heading 2' else RGBColor(0, 0, 0)


def para(text='', bold=False, italic=False, color=None, size=None, after=None):
    p = d.add_paragraph()
    if text:
        r = p.add_run(text)
        r.bold, r.italic = bold, italic
        if color:
            r.font.color.rgb = color
        if size:
            r.font.size = Pt(size)
    p.paragraph_format.space_after = Pt(6 if after is None else after)
    return p


def bullet(text):
    p = d.add_paragraph()
    p._p.insert(0, copy.deepcopy(bullet_ppr))
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.1
    p.add_run(text)
    return p


def bullet_grid(items, cols=2):
    """Bulleted items in a borderless multi-column table."""
    rows = (len(items) + cols - 1) // cols
    table = d.add_table(rows=rows, cols=cols)
    for i, item in enumerate(items):
        cell = table.cell(i % rows, i // rows)
        cp = cell.paragraphs[0]
        cp._p.insert(0, copy.deepcopy(bullet_ppr))
        cp.paragraph_format.left_indent = Pt(14)
        cp.paragraph_format.first_line_indent = Pt(-10)
        cp.paragraph_format.space_before = Pt(0)
        cp.paragraph_format.space_after = Pt(2)
        cp.paragraph_format.line_spacing = 1.1
        cp.paragraph_format.keep_with_next = True
        cp.add_run(item)
    for row in table.rows:
        tr_pr = row._tr.get_or_add_trPr()
        tr_pr.append(tr_pr.makeelement(qn('w:cantSplit'), {}))
    return table


def heading(text, level):
    return d.add_heading(text, level=level)


def dated(left, right, color=None):
    """A bold line with the date right-aligned on the same line."""
    p = d.add_paragraph()
    p.paragraph_format.tab_stops.add_tab_stop(text_width, WD_TAB_ALIGNMENT.RIGHT)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(left)
    r.bold = True
    if color:
        r.font.color.rgb = color
    r = p.add_run('\t' + right)
    r.font.color.rgb = MUTE
    return p


# Header
heading('CHESTER AGSAMOSAM', 1)
para('Software Engineer', bold=True, color=ACCENT, size=13, after=0)
para('Web Applications · AI-Powered Web Apps · Automations', color=MUTE, after=2)
para('Lipa City, Batangas, Philippines', after=6)
contact = para(after=0)
for label, value in [
    ('Email', 'chesteragsamosam@gmail.com'),
    ('Phone', '+63 962 690 8392'),
    ('LinkedIn', 'linkedin.com/in/chesteragsamosam'),
    ('Portfolio', 'chesteragsamosam.github.io/chesteragsamosam'),
]:
    if contact.runs:
        contact.add_run().add_break()
    contact.add_run(f'{label}: ').bold = True
    contact.add_run(value)

heading('PROFESSIONAL SUMMARY', 2)
para('Software engineer with 9 years of experience building and maintaining production web '
     'applications, including five years on a widely used digital wallet in the Philippines. '
     'Experienced in Vue.js, Nuxt, TypeScript, JavaScript, Svelte, HTML, CSS, Tailwind CSS, and '
     'Bootstrap, with full-stack experience in Laravel, PHP, MySQL, and REST APIs.')
para('Experienced in delivering production features, performance optimization, component '
     'development, refactoring, troubleshooting, and technical problem-solving within enterprise '
     'environments, and in mentoring fellow developers. Comfortable owning work across the '
     'frontend and backend when a project calls for it.')
para('Alongside web development, I build AI-powered web apps and automations: LLM features, '
     'assistants, and search that work with a business\'s own data, and automated workflows '
     'connected to the tools a team already uses. I build them to the same engineering '
     'standards as the rest of my work.')

heading('CORE STRENGTHS', 2)
strengths = [
    'Frontend Development & Architecture',
    'Vue.js 2/3, Nuxt, Svelte & TypeScript',
    'UI Development & Responsive Design',
    'Component Design & Reusability',
    'Performance Optimization',
    'Code Refactoring & Maintainability',
    'Laravel & Full-Stack Development',
    'REST APIs & System Integrations',
    'Database & Backend Development',
    'Debugging & Production Support',
    'Technical Refinement',
    'Developer Mentorship',
    'AI-Powered Web Apps',
    'Workflow Automation',
]
bullet_grid(strengths)

heading('SERVICES', 2)
for lead, detail in [
    ('Web applications', 'responsive frontends, Laravel backends, and REST APIs, built for '
     'performance and long-term maintainability.'),
    ('AI-powered web apps', 'LLM features, assistants, and search that work with a business\'s '
     'own data, built into new or existing products.'),
    ('Automations', 'repetitive workflows automated and connected to existing APIs, CRMs, email, '
     'and documents.'),
]:
    p = bullet('')
    p.add_run(f'{lead}: ').bold = True
    p.add_run(detail)

heading('PROFESSIONAL EXPERIENCE', 2)

heading('ASCENDION', 3)
dated('Development Specialist · Frontend Developer', 'November 2021 – Present', ACCENT)
para('Contribute to the development and ongoing improvement of a highly popular Philippine '
     'digital wallet, working within a production enterprise environment.')
for item in [
    'Deliver features, production support, and reusable web-component development for a '
    'large-scale digital wallet platform.',
    'Build and maintain production user interfaces with a focus on performance, maintainability, '
    'reusability, and long-term scalability.',
    'Optimize and refactor production code to improve structure, performance, consistency, and '
    'maintainability.',
    'Propose technical solutions during refinement and identify potential issues before '
    'development and release.',
    'Investigate and resolve defects and production issues.',
    'Provide technical guidance and mentorship to fellow developers.',
]:
    bullet(item)

heading('CODABYTE.IO', 3)
dated('Full Stack Developer / Engineer', 'May 2020 – December 2021', ACCENT)
para('Worked across frontend and backend development for web applications and supporting systems.')
for item in [
    'Developed and maintained web applications across the frontend and backend.',
    'Handled database administration and website design.',
    'Implemented and supported real-time cryptocurrency data streaming.',
    'Troubleshot, debugged, and resolved defects across the application stack.',
    'Built application features with usability, maintainability, and system reliability in mind.',
]:
    bullet(item)

heading('FREELANCE', 3)
dated('Web Application Developer', 'May 2017 – 2020', ACCENT)
para('Developed and maintained web applications for clients across frontend and backend projects.')
for item in [
    'Built e-commerce websites, landing pages, and web applications using JavaScript, HTML, CSS, '
    'Bootstrap, Tailwind, PHP, and MySQL.',
    'Turned designs, mockups, and wireframes into responsive, visually appealing interfaces.',
    'Developed backend applications, databases, and RESTful APIs to support client projects.',
    'Weighed security, performance, maintainability, and reliability when designing solutions.',
]:
    bullet(item)

heading('TECHNICAL SKILLS', 2)
for group, items in [
    ('Frontend', 'TypeScript · JavaScript · Vue.js 2/3 · Nuxt · Svelte · HTML5 · CSS3'),
    ('UI & Styling', 'Tailwind CSS · Bootstrap · Responsive Web Design · Web UI Development'),
    ('Backend & Full Stack', 'Laravel · PHP · MySQL · REST APIs · Real-time Data · Cloudflare Workers'),
    ('Engineering Practices', 'Performance Optimization · Refactoring · Component Development · '
     'Debugging · Technical Refinement · Mentorship'),
    ('AI & Automation', 'LLM Integration · Tool Calling · RAG · Prompt Design · Workflow Automation'),
    ('Tooling', 'Git · GitHub · GitLab · GitHub Actions'),
]:
    p = para(after=4)
    p.add_run(f'{group}: ').bold = True
    p.add_run(items)

heading('EDUCATION', 2)
for school, degree, years in [
    ('Kolehiyo ng Lungsod ng Lipa', 'Bachelor of Science in Computer Science', '2017 – 2021'),
    ('AMA University', 'Bachelor of Science in Computer Engineering', '2015 – 2017'),
    ('Lipa City Colleges', 'Bachelor of Science in Computer Engineering', '2013 – 2015'),
]:
    dated(school, years)
    para(degree, after=6)

heading('LANGUAGES', 2)
p = para()
p.add_run('Filipino').bold = True
p.add_run(' — Native or Bilingual Proficiency')
p.add_run().add_break()
p.add_run('English').bold = True
p.add_run(' — Limited Working Proficiency')

heading('REFERENCES', 2)
for name, role, phone, email in [
    ('Louie Decatoria', 'Domain Lead, Mynt / G-Xchange', '0956 566 2716', 'louie.decatoria@gcash.com'),
    ('Clyde Escobidal', 'Software Engineer, Kick', '0961 991 4204', 'cleidoscope@gmail.com'),
]:
    p = para(after=6)
    p.add_run(name).bold = True
    p.add_run().add_break()
    p.add_run(role)
    p.add_run().add_break()
    p.add_run(f'Phone: {phone}  ·  Email: {email}')

heading('PROFESSIONAL PROFILE', 2)
para('Full-stack range, with AI-powered apps and automations on top.', bold=True)
para('Focused on building production web applications that are maintainable, performant, '
     'responsive, and practical to evolve. Experienced in enterprise frontend development, able '
     'to work across backend systems when needed, and able to add AI-powered features and '
     'automations where they genuinely help a product or a team.')

d.core_properties.title = 'Chester Agsamosam CV'
d.core_properties.author = 'Chester Agsamosam'
d.save(PATH)
print('saved', PATH)
