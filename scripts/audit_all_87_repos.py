import json
import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/all_repos.json', 'r', encoding='utf-8') as f:
    repos = json.load(f)

with open('src/data/portfolio-data.ts', 'r', encoding='utf-8') as f:
    ts_content = f.read()

print(f"Total repositories scanned: {len(repos)}")

included = []
skipped = []

for r in repos:
    name = r['name']
    url = r.get('url', '')
    is_fork = r.get('isFork', False)
    desc = r.get('description') or 'No description'
    stars = r.get('stargazerCount', 0)
    
    # Check if url or name is in ts_content
    if name.lower() in ts_content.lower() or (url and url.lower() in ts_content.lower()):
        included.append((name, is_fork, desc, stars, url))
    else:
        skipped.append((name, is_fork, desc, stars, url))

print(f"\n==================== INCLUDED IN PORTFOLIO ({len(included)}) ====================")
for name, is_fork, desc, stars, url in included:
    fork_tag = "[FORK]" if is_fork else "[ORIG]"
    print(f"{fork_tag:6s} {name:28s} ({stars}*) : {desc[:70]}")

print(f"\n==================== SKIPPED / UTILITY / NON-PROJECT ({len(skipped)}) ====================")
for name, is_fork, desc, stars, url in skipped:
    fork_tag = "[FORK]" if is_fork else "[ORIG]"
    print(f"{fork_tag:6s} {name:28s} ({stars}*) : {desc[:70]}")
