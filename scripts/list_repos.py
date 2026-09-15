import subprocess
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

cmd = ['gh', 'repo', 'list', 'nikhilpravinpise', '--limit', '100', '--json', 'name,description,url,isFork,parent,stargazerCount,primaryLanguage,createdAt,updatedAt,homepageUrl,isPrivate']
out = subprocess.check_output(cmd, encoding='utf-8')
repos = json.loads(out)
print(f"Total repos fetched: {len(repos)}\n")

with open('scripts/all_repos.json', 'w', encoding='utf-8') as f:
    json.dump(repos, f, indent=2)

for i, r in enumerate(repos):
    parent = r.get('parent')
    fork_str = ""
    if r.get('isFork') and parent:
        fork_str = f" [FORK of {parent.get('name')} by {parent.get('owner', {}).get('login')}]"
    elif r.get('isFork'):
        fork_str = " [FORK]"
    desc = r.get('description') or 'No description'
    lang = r.get('primaryLanguage', {}).get('name') if r.get('primaryLanguage') else 'Unknown'
    stars = r.get('stargazerCount', 0)
    print(f"{i+1}. {r['name']}{fork_str} ({lang}, {stars} stars)")
    print(f"   Desc: {desc}")
    print(f"   URL: {r['url']}")
    if r.get('homepageUrl'):
        print(f"   Homepage: {r['homepageUrl']}")
    print()
