import json
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')

# The private project IDs to remove are loaded from scripts/private_ids.json,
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
    ts = f.read()

# Match all projects
projects_blocks = re.findall(r'(\{\s*id:\s*"([^"]+)",[\s\S]*?\n  \})', ts)

print(f"Total projects in file: {len(projects_blocks)}")

remaining_public = []
for block, pid in projects_blocks:
    if pid in PRIVATE_IDS:
        print(f"REMOVING (Private): {pid}")
    else:
        # Extract title and github
        t_m = re.search(r'title:\s*"([^"]+)"', block)
        g_m = re.search(r'github:\s*"([^"]+)"', block)
        c_m = re.search(r'category:\s*"([^"]+)"', block)
        f_m = re.search(r'featured:\s*(true|false)', block)
        title = t_m.group(1) if t_m else pid
        github = g_m.group(1) if g_m else ""
        category = c_m.group(1) if c_m else ""
        featured = f_m.group(1) == "true" if f_m else False
        remaining_public.append({
            "id": pid,
            "title": title,
            "github": github,
            "category": category,
            "featured": featured,
            "block": block
        })

print(f"\nRemaining PUBLIC projects count: {len(remaining_public)}")

# Verify each remaining public repo with gh cli
print("\nVerifying each remaining public repository...")
for p in remaining_public:
    if not p['github']:
        print(f"WARNING: No github link for {p['id']}")
        continue
    m = re.search(r'github\.com/([^/]+/[^/#?]+)', p['github'])
    repo = m.group(1)
    res = subprocess.run(['gh', 'repo', 'view', repo, '--json', 'isPrivate,visibility'], capture_output=True, text=True)
    if res.returncode != 0:
        print(f"FAIL: {p['id']} ({repo}) -> {res.stderr.strip()}")
    else:
        data = json.loads(res.stdout)
        if data.get('isPrivate'):
            print(f"FAIL: {p['id']} ({repo}) is STILL PRIVATE!")
        else:
            feat_tag = "[FLAGSHIP]" if p['featured'] else "          "
            print(f"  OK (PUBLIC): {feat_tag} [{p['category']:5s}] {p['id']:22s} | {p['title']}")
