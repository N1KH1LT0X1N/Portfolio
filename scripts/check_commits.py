import json
import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/repo_contributions.json', 'r', encoding='utf-8') as f:
    repos = json.load(f)

print("Repos where Nikhil has commits:")
for r in repos:
    mc = r.get('my_commits', 0)
    if mc > 0:
        fork_info = f"[FORK of {r.get('parentOwner')}/{r.get('parent')}]" if r.get('isFork') else "[ORIGINAL]"
        print(f"  - {r['name']:35s} | {mc:3d} commits | {fork_info}")
