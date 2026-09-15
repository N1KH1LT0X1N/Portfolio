import json
import re
import sys

# The private project IDs to strip are loaded from scripts/private_ids.json,
# which is gitignored because it names private repositories (see scripts/README.md).
# Schema: a JSON array of {"id": "slug", "probe": "optional display substring"}
# objects; a bare string is accepted as shorthand for {"id": "slug"}.
PRIVATE_IDS_PATH = 'scripts/private_ids.json'
try:
    with open(PRIVATE_IDS_PATH, 'r', encoding='utf-8') as f:
        _private_entries = json.load(f)
except FileNotFoundError:
    sys.exit(
        f"ERROR: {PRIVATE_IDS_PATH} not found.\n"
        'Create it containing a JSON array of the private project slugs, e.g.\n'
        '["slug-1", "slug-2"]\n'
        '(object entries with an optional "probe" field are also accepted - see scripts/README.md).'
    )

PRIVATE_IDS = {e if isinstance(e, str) else e['id'] for e in _private_entries}

with open('src/data/portfolio-data.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Find projects block between 'export const projects: Project[] = [' and '];\n\nexport interface Skill'
start_marker = 'export const projects: Project[] = ['
end_marker = 'export interface Skill'

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Failed to find boundaries!")
    exit(1)

projects_chunk = content[start_idx + len(start_marker):end_idx].rstrip()
# Strip the trailing '];'
if projects_chunk.endswith(';'):
    projects_chunk = projects_chunk[:-1].rstrip()
if projects_chunk.endswith(']'):
    projects_chunk = projects_chunk[:-1].rstrip()

# Parse individual project objects
blocks = re.findall(r'(\s*\{[\s\S]*?\n  \})', projects_chunk)
print(f"Total parsed objects: {len(blocks)}")

filtered_blocks = []
removed_ids = []

for b in blocks:
    id_m = re.search(r'id:\s*"([^"]+)"', b)
    if not id_m:
        continue
    pid = id_m.group(1)
    if pid in PRIVATE_IDS:
        removed_ids.append(pid)
    else:
        filtered_blocks.append(b.strip())

print(f"Removed {len(removed_ids)} private projects: {removed_ids}")
print(f"Retained {len(filtered_blocks)} public projects")

output_ts = start_marker + "\n  " + ",\n  ".join(filtered_blocks) + "\n];\n\n"

with open('scripts/clean_public_projects.ts', 'w', encoding='utf-8') as f:
    f.write(output_ts)

print("Saved scripts/clean_public_projects.ts")
