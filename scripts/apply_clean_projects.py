with open('src/data/portfolio-data.ts', 'r', encoding='utf-8') as f:
    full_content = f.read()

with open('scripts/clean_public_projects.ts', 'r', encoding='utf-8') as f:
    clean_projects = f.read()

start_marker = 'export const projects: Project[] = ['
end_marker = 'export interface Skill'

start_idx = full_content.find(start_marker)
end_idx = full_content.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Markers not found!")
    exit(1)

new_content = full_content[:start_idx] + clean_projects + full_content[end_idx:]

with open('src/data/portfolio-data.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated src/data/portfolio-data.ts with clean public projects!")
