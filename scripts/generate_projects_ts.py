import json
import sys

# The hand-authored project metadata lives in scripts/projects_data.json, which
# is gitignored because it references private repositories (see scripts/README.md).
PROJECTS_DATA_PATH = 'scripts/projects_data.json'
try:
    with open(PROJECTS_DATA_PATH, 'r', encoding='utf-8') as f:
        projects_data = json.load(f)
except FileNotFoundError:
    sys.exit(
        f"ERROR: {PROJECTS_DATA_PATH} not found.\n"
        "Create it containing the JSON array of project objects "
        "(it is gitignored - see scripts/README.md)."
    )

print(f"Total projects to export: {len(projects_data)}")

# Format into TypeScript array
ts_items = []
for p in projects_data:
    demo_line = f'    demo: "{p["demo"]}",\n' if "demo" in p else ""
    ts_items.append(f'''  {{
    id: "{p['id']}",
    title: "{p['title']}",
    description:
      "{p['description']}",
    tech: {json.dumps(p['tech'])},
    status: "{p['status']}",
    github: "{p['github']}",
{demo_line}    featured: {str(p['featured']).lower()},
    category: "{p['category']}",
    badge: "{p['badge']}",
  }}''')

projects_ts = "export const projects: Project[] = [\n" + ",\n".join(ts_items) + "\n];"

with open('scripts/generated_projects.ts', 'w', encoding='utf-8') as f:
    f.write(projects_ts)

print(f"Generated projects TypeScript! Size: {len(projects_ts)} chars")
