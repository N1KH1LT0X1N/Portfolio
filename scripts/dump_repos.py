import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/all_repos.json', encoding='utf-8') as f:
    repos = json.load(f)

with open('scripts/repos_summary.txt', 'w', encoding='utf-8') as out:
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
        out.write(f"{i+1}. {r['name']}{fork_str} ({lang}, {stars} stars)\n")
        out.write(f"   Desc: {desc}\n")
        out.write(f"   URL: {r['url']}\n")
        if r.get('homepageUrl'):
            out.write(f"   Homepage: {r['homepageUrl']}\n")
        out.write("\n")

print(f"Written summary for {len(repos)} repositories to scripts/repos_summary.txt")
