import { describe, expect, it } from "vitest";
import {
  achievements,
  certifications,
  education,
  experience,
  extracurriculars,
  navLinks,
  personalInfo,
  projects,
  sections,
  skills,
  stats,
  upcomingArticles,
} from "./portfolio-data";

const expectHttpsUrl = (value: string | undefined): void => {
  expect(value).toBeDefined();
  let url: URL;
  try {
    url = new URL(value as string);
  } catch {
    throw new Error(`Expected a valid URL, got: ${String(value)}`);
  }
  expect(url.protocol).toBe("https:");
};

describe("personalInfo", () => {
  it("has a real email shape", () => {
    expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("has only https URLs", () => {
    const urlFields = [
      "github",
      "linkedin",
      "huggingface",
      "terminal",
      "portfolio",
      "resume",
      "avatar",
    ] as const;
    for (const field of urlFields) {
      expectHttpsUrl(personalInfo[field]);
    }
  });

  it("has non-empty trimmed identity fields", () => {
    for (const field of ["name", "fullName", "title", "location"] as const) {
      const value = personalInfo[field];
      expect(value.length).toBeGreaterThan(0);
      expect(value).toBe(value.trim());
    }
  });
});

describe("stats and education", () => {
  it("has a cgpa in [0, 10] and positive integer counters", () => {
    expect(typeof stats.cgpa).toBe("number");
    expect(stats.cgpa).toBeGreaterThanOrEqual(0);
    expect(stats.cgpa).toBeLessThanOrEqual(10);

    // Every numeric counter is a positive integer (cgpa is a decimal and is
    // covered above, hackathons is a "8+" style string).
    for (const [key, value] of Object.entries(stats)) {
      if (typeof value !== "number" || key === "cgpa") continue;
      expect(Number.isInteger(value), `${key} should be an integer`).toBe(true);
      expect(value).toBeGreaterThan(0);
    }
    expect(Object.keys(stats).length).toBeGreaterThanOrEqual(3);
  });

  it("education.cgpa agrees with stats.cgpa", () => {
    const match = education.cgpa.match(/^(\d+(?:\.\d+)?)\/(\d+)$/);
    expect(match, `education.cgpa should look like "9.14/10", got ${education.cgpa}`).not.toBeNull();
    expect(Number(match![1])).toBe(stats.cgpa);
    expect(Number(match![2])).toBe(10);
  });
});

describe("sections and navLinks", () => {
  it("sections have unique ids, non-empty labels and include home", () => {
    const ids = sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const section of sections) {
      expect(section.label.length).toBeGreaterThan(0);
      expect(section.label).toBe(section.label.trim());
    }
    expect(ids).toContain("home");
  });

  it("navLinks is derived correctly from sections", () => {
    expect(navLinks).toHaveLength(sections.length - 1);
    const sectionIds = new Set(sections.map((section) => section.id));
    const hrefs = navLinks.map((link) => link.href);
    expect(hrefs).not.toContain("#home");
    for (const link of navLinks) {
      expect(link.href.startsWith("#")).toBe(true);
      expect(sectionIds.has(link.href.slice(1) as (typeof sections)[number]["id"])).toBe(true);
      expect(link.label.length).toBeGreaterThan(0);
    }
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});

const idCollections: ReadonlyArray<
  readonly [string, ReadonlyArray<{ id: string | number }>]
> = [
  ["experience", experience],
  ["extracurriculars", extracurriculars],
  ["projects", projects],
  ["certifications", certifications],
  ["achievements", achievements],
  ["upcomingArticles", upcomingArticles],
];

describe.each(idCollections)("%s", (_name, items) => {
  it("is non-empty with unique ids", () => {
    expect(items.length).toBeGreaterThan(0);
    const ids = items.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("projects", () => {
  const allowedStatuses = new Set(["live", "archived", "in-progress"]);
  const allowedCategories = new Set(["ai", "mcp", "ml", "web", "tools"]);

  it("every project is well formed", () => {
    for (const project of projects) {
      expect(project.title.length, project.id).toBeGreaterThan(0);
      expect(project.description.length, project.id).toBeGreaterThan(0);
      expect(project.tech.length, project.id).toBeGreaterThan(0);
      for (const tech of project.tech) {
        expect(tech.length, `${project.id} has an empty tech entry`).toBeGreaterThan(0);
      }
      expect(allowedStatuses.has(project.status), project.id).toBe(true);
      expect(allowedCategories.has(project.category), project.id).toBe(true);
      if (project.github !== undefined) expectHttpsUrl(project.github);
      if (project.demo !== undefined) expectHttpsUrl(project.demo);
    }
  });

  it("has at least one featured project and every featured project has a badge", () => {
    const featured = projects.filter((project) => project.featured);
    expect(featured.length).toBeGreaterThan(0);
    for (const project of featured) {
      expect(project.badge, `${project.id} is featured but has no badge`).toBeDefined();
      expect(project.badge!.length).toBeGreaterThan(0);
    }
  });
});

describe("certifications", () => {
  it("every link, when present, is a valid https URL", () => {
    for (const cert of certifications) {
      if (cert.link !== undefined) expectHttpsUrl(cert.link);
    }
  });
});

describe("achievements", () => {
  it("every icon is one of the four allowed values", () => {
    const allowedIcons = new Set(["trophy", "medal", "star", "award"]);
    for (const achievement of achievements) {
      expect(allowedIcons.has(achievement.icon), achievement.id).toBe(true);
    }
  });
});

describe("skills", () => {
  it("every category key maps to a non-empty array of valid skills", () => {
    const allowedCategories = new Set(["languages", "ml", "ai", "tools"]);
    const entries = Object.entries(skills);
    expect(entries.length).toBeGreaterThan(0);
    for (const [category, skillList] of entries) {
      expect(allowedCategories.has(category), `unexpected skills key: ${category}`).toBe(true);
      expect(skillList.length, `skills.${category} is empty`).toBeGreaterThan(0);
      for (const skill of skillList) {
        expect(skill.name.length).toBeGreaterThan(0);
        expect(allowedCategories.has(skill.category), skill.name).toBe(true);
        expect(skill.category, `${skill.name} filed under wrong key`).toBe(category);
      }
    }
  });
});

describe("experience", () => {
  it("every item has at least one non-empty highlight and a valid status", () => {
    for (const item of experience) {
      expect(item.highlights.length, `experience ${item.id}`).toBeGreaterThan(0);
      for (const highlight of item.highlights) {
        expect(highlight.length, `experience ${item.id} has an empty highlight`).toBeGreaterThan(0);
      }
      expect(["active", "completed"]).toContain(item.status);
    }
  });
});

const exportedData: Record<string, unknown> = {
  personalInfo,
  stats,
  education,
  experience,
  extracurriculars,
  projects,
  skills,
  certifications,
  achievements,
  sections,
  navLinks,
  upcomingArticles,
};

const collectStrings = (
  value: unknown,
  path: string,
  out: Array<readonly [string, string]>,
): void => {
  if (typeof value === "string") {
    out.push([path, value]);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, out));
    return;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      collectStrings(entry, path ? `${path}.${key}` : key, out);
    }
  }
};

describe("exported data hygiene", () => {
  it("no string field contains doubled or leading/trailing spaces", () => {
    const strings: Array<readonly [string, string]> = [];
    collectStrings(exportedData, "", strings);
    expect(strings.length).toBeGreaterThan(0);
    const offenders = strings.filter(
      ([, value]) => value !== value.trim() || value.includes("  "),
    );
    expect(offenders.map(([path, value]) => `${path}: ${JSON.stringify(value)}`)).toEqual([]);
  });
});
