import json
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/portfolio-data.ts', 'r', encoding='utf-8') as f:
    ts = f.read()

# Find each project with its id, title, and github
projects_raw = re.findall(r'id:\s*"([^"]+)",\s*title:\s*"([^"]+)"[\s\S]*?github:\s*"([^"]+)"', ts)

print(f"Total projects with GitHub links: {len(projects_raw)}")

private_or_invalid = []
public_repos = []

for pid, title, gh_url in projects_raw:
    # Extract owner/repo
    m = re.search(r'github\.com/([^/]+/[^/#?]+)', gh_url)
    if not m:
        print(f"Malformed URL: {gh_url}")
        continue
    repo_slug = m.group(1)
    
    # Query gh cli for visibility
    cmd = ['gh', 'repo', 'view', repo_slug, '--json', 'isPrivate,visibility,isFork']
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"[ERROR/INACCESSIBLE] {pid} ({repo_slug}): {res.stderr.strip()}")
        private_or_invalid.append((pid, title, repo_slug, "inaccessible/error"))
    else:
        try:
            data = json.loads(res.stdout)
            is_priv = data.get('isPrivate', False)
            vis = data.get('visibility', 'PUBLIC')
            if is_priv or vis.upper() == 'PRIVATE':
                print(f"[PRIVATE] {pid} ({repo_slug}) is PRIVATE!")
                private_or_invalid.append((pid, title, repo_slug, "private"))
            else:
                public_repos.append((pid, title, repo_slug, data.get('isFork', False)))
        except Exception as e:
            print(f"[PARSE ERROR] {pid} ({repo_slug}): {e}")

print(f"\n--- SUMMARY ---")
print(f"Public: {len(public_repos)}")
print(f"Private/Inaccessible: {len(private_or_invalid)}")
for item in private_or_invalid:
    print(f"  REMOVE: {item[0]} | {item[1]} | {item[2]} ({item[3]})")
