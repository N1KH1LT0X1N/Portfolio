import re

with open('src/data/portfolio-data.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Match projects
pattern = r'id:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*description:\s*"([^"]+)",[\s\S]*?category:\s*"([^"]+)"'
matches = re.findall(r'id:\s*"([^"]+)",\s*title:\s*"([^"]+)"', content)

# Exclude experience/extracurriculars if any match
project_matches = [m for m in matches if m[0] not in ('1',)]

print(f"Total projects found: {len(project_matches)}")
categories = {}
for i, (pid, title) in enumerate(project_matches):
    # Find category for this project
    cat_match = re.search(r'id:\s*"' + re.escape(pid) + r'"[\s\S]*?category:\s*"([^"]+)"', content)
    cat = cat_match.group(1) if cat_match else "unknown"
    categories[cat] = categories.get(cat, 0) + 1
    print(f"{i+1:2d}. [{cat.upper():5s}] {pid:25s} | {title}")

print("\nCategory breakdown:")
for cat, count in categories.items():
    print(f"  - {cat.upper()}: {count}")
