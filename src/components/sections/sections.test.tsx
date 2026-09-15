import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  achievements,
  certifications,
  education,
  experience,
  extracurriculars,
  personalInfo,
  projects,
  skills,
  stats,
  upcomingArticles,
} from "@/data/portfolio-data";
import { renderWithRouter } from "@/test/render";
import { Hero } from "./Hero";
import { About } from "./About";
import { Experience } from "./Experience";
import { Extracurriculars } from "./Extracurriculars";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Certifications } from "./Certifications";
import { Achievements } from "./Achievements";
import { Blog } from "./Blog";
import { Contact } from "./Contact";

const expectSectionId = (container: HTMLElement, id: string) => {
  const section = container.querySelector("section");
  expect(section).not.toBeNull();
  expect(section).toHaveAttribute("id", id);
};

describe("Hero", () => {
  it("renders section#home with the owner's name and title", () => {
    const { container } = render(<Hero />);
    expectSectionId(container, "home");
    const h1 = container.querySelector("h1");
    const [first, ...rest] = personalInfo.name.split(" ");
    expect(h1).toHaveTextContent(first.toUpperCase());
    expect(h1).toHaveTextContent(rest.join(" ").toUpperCase());
    expect(screen.getByText(personalInfo.title)).toBeInTheDocument();
  });
});

describe("About", () => {
  it("renders section#about with education and identity data", () => {
    const { container } = render(<About />);
    expectSectionId(container, "about");
    expect(screen.getByText(education.shortName)).toBeInTheDocument();
    expect(screen.getByText(personalInfo.location)).toBeInTheDocument();
    expect(screen.getByText(String(stats.cgpa))).toBeInTheDocument();
  });
});

describe("Experience", () => {
  it("renders section#experience with every experience entry", () => {
    const { container } = render(<Experience />);
    expectSectionId(container, "experience");
    const section = container.querySelector("section") as HTMLElement;
    expect(screen.getByText(experience[0].role.toUpperCase())).toBeInTheDocument();
    for (const exp of experience) {
      expect(screen.getByText(exp.organization)).toBeInTheDocument();
    }
    expect(within(section).getAllByRole("heading", { level: 3 })).toHaveLength(
      experience.length,
    );
  });
});

describe("Extracurriculars", () => {
  it("renders section#extracurriculars with one card per entry", () => {
    const { container } = render(<Extracurriculars />);
    expectSectionId(container, "extracurriculars");
    const section = container.querySelector("section") as HTMLElement;
    for (const item of extracurriculars) {
      expect(screen.getByText(item.role.toUpperCase())).toBeInTheDocument();
      expect(screen.getByText(item.organization)).toBeInTheDocument();
    }
    expect(within(section).getAllByRole("heading", { level: 3 })).toHaveLength(
      extracurriculars.length,
    );
  });
});

describe("Projects", () => {
  it("renders section#projects with the featured projects", () => {
    const { container } = render(<Projects />);
    expectSectionId(container, "projects");
    for (const project of projects.filter((p) => p.featured)) {
      expect(screen.getByText(project.title.toUpperCase())).toBeInTheDocument();
    }
  });

  it("category filter narrows the rendered set", async () => {
    const user = userEvent.setup();
    const { container } = render(<Projects />);
    const section = container.querySelector("section") as HTMLElement;

    await user.click(screen.getByRole("button", { name: /mcp ecosystem/i }));

    // Filtered projects render as flagship cards (h3) or archive rows (h4).
    const expected = projects.filter((p) => p.category === "mcp");
    const titles = [
      ...within(section).getAllByRole("heading", { level: 3 }),
      ...within(section).getAllByRole("heading", { level: 4 }),
    ];
    expect(titles).toHaveLength(expected.length);
    for (const project of expected) {
      expect(screen.getByText(project.title.toUpperCase())).toBeInTheDocument();
    }
    const excluded = projects.find((p) => p.category !== "mcp");
    expect(
      screen.queryByText(excluded!.title.toUpperCase()),
    ).not.toBeInTheDocument();
  });

  it("archive shows a capped preview and expands on demand", async () => {
    const user = userEvent.setup();
    const { container } = render(<Projects />);
    const section = container.querySelector("section") as HTMLElement;

    const nonFeatured = projects.filter((p) => !p.featured);
    const featured = projects.filter((p) => p.featured);

    // Flagships always render as cards; archive preview is capped at 8.
    expect(within(section).getAllByRole("heading", { level: 3 })).toHaveLength(
      featured.length,
    );
    expect(within(section).getAllByRole("heading", { level: 4 })).toHaveLength(
      Math.min(8, nonFeatured.length),
    );

    await user.click(
      screen.getByRole("button", {
        name: new RegExp(`show all ${nonFeatured.length} projects`, "i"),
      }),
    );

    expect(within(section).getAllByRole("heading", { level: 4 })).toHaveLength(
      nonFeatured.length,
    );
  });
});

describe("Skills", () => {
  it("renders section#skills with every skill name", () => {
    const { container } = render(<Skills />);
    expectSectionId(container, "skills");
    for (const skillList of Object.values(skills)) {
      for (const skill of skillList) {
        expect(screen.getByText(skill.name)).toBeInTheDocument();
      }
    }
  });
});

describe("Certifications", () => {
  it("renders section#certifications with every certification title", () => {
    const { container } = render(<Certifications />);
    expectSectionId(container, "certifications");
    for (const cert of certifications) {
      expect(screen.getByText(cert.title)).toBeInTheDocument();
    }
  });
});

describe("Achievements", () => {
  it("renders section#achievements with every achievement title", () => {
    const { container } = render(<Achievements />);
    expectSectionId(container, "achievements");
    for (const achievement of achievements) {
      expect(screen.getByText(achievement.title.toUpperCase())).toBeInTheDocument();
    }
  });
});

describe("Blog", () => {
  it("renders section#blog with every upcoming article title", () => {
    const { container } = renderWithRouter(<Blog />);
    const section = container.querySelector("section");
    expect(section).not.toBeNull();
    expect(section).toHaveAttribute("id", "blog");
    for (const article of upcomingArticles) {
      expect(screen.getByText(article.title)).toBeInTheDocument();
    }
  });
});

describe("Contact", () => {
  it("renders section#contact with a mailto link to the contact email", () => {
    const { container } = render(<Contact />);
    expectSectionId(container, "contact");
    const mailto = container.querySelectorAll(
      `a[href="mailto:${personalInfo.email}"]`,
    );
    expect(mailto.length).toBeGreaterThan(0);
  });
});
