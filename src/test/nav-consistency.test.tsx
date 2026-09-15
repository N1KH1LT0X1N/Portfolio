import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingDock } from "@/components/ui/FloatingDock";
import { TooltipProvider } from "@/components/ui/tooltip";
import { navLinks, sections } from "@/data/portfolio-data";
import { renderApp } from "./render";

describe("nav consistency", () => {
  it("Index renders exactly the declared sections, in order", async () => {
    await renderApp();
    const renderedIds = Array.from(document.querySelectorAll("section[id]")).map(
      (el) => el.id,
    );

    // Every declared section is rendered (catches nav pointing at nothing).
    for (const section of sections) {
      expect(renderedIds).toContain(section.id);
    }
    // Every rendered section[id] is declared (catches a section nav forgot).
    const declaredIds = new Set(sections.map((section) => section.id));
    for (const id of renderedIds) {
      expect(declaredIds.has(id as (typeof sections)[number]["id"])).toBe(true);
    }
    // sections is documented as being in DOM order.
    expect(renderedIds).toEqual(sections.map((section) => section.id));
  });

  it("Navbar mobile menu renders one link per navLinks entry", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <Navbar />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Toggle menu" }));

    const dropdown = document.querySelector("header div.animate-snap-in");
    expect(dropdown).not.toBeNull();

    const hashLinks = within(dropdown as HTMLElement)
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("#"));
    // navLinks plus the extra hardcoded "Home" link.
    expect(hashLinks).toHaveLength(navLinks.length + 1);

    for (const link of navLinks) {
      const anchor = hashLinks.find(
        (el) => el.getAttribute("href") === link.href,
      );
      expect(anchor, `missing mobile link ${link.href}`).toBeDefined();
      expect(anchor).toHaveTextContent(link.label);
    }
  });

  it("FloatingDock renders one button per section and clicking scrolls", async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.spyOn(Element.prototype, "scrollIntoView");

    render(
      <TooltipProvider>
        <section id="about" />
        <FloatingDock />
      </TooltipProvider>,
    );

    const dock = screen.getByRole("navigation", {
      name: "Floating section navigation dock",
    });
    const buttons = within(dock).getAllByRole("button");
    expect(buttons).toHaveLength(sections.length);
    for (const section of sections) {
      expect(
        within(dock).getByRole("button", {
          name: `Navigate to ${section.label}`,
        }),
      ).toBeInTheDocument();
    }

    await user.click(
      within(dock).getByRole("button", { name: "Navigate to About" }),
    );
    expect(scrollSpy).toHaveBeenCalled();
  });
});
