import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import { upcomingArticles } from "@/data/portfolio-data";
import { renderApp } from "./render";

describe("routing", () => {
  it("/ renders the Index page past the splash", async () => {
    await renderApp({ route: "/" });
    expect(document.querySelector("section#home")).toBeInTheDocument();
    expect(document.querySelector("section#contact")).toBeInTheDocument();
  });

  it("/blog renders the blog page and its upcoming articles", async () => {
    await renderApp({ route: "/blog" });
    expect(
      screen.getByRole("heading", { name: /research essays/i }),
    ).toBeInTheDocument();
    for (const article of upcomingArticles) {
      expect(screen.getByText(article.title)).toBeInTheDocument();
    }
  });

  it("/blog/some-slug redirects to /blog", async () => {
    const { router } = await renderApp({ route: "/blog/some-slug" });
    expect(router.state.location.pathname).toBe("/blog");
    expect(
      screen.getByRole("heading", { name: /research essays/i }),
    ).toBeInTheDocument();
  });

  it("/does-not-exist renders NotFound", async () => {
    // NotFound logs the attempted path; keep it out of stderr.
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await renderApp({ route: "/does-not-exist" });
    expect(
      screen.getByRole("heading", { name: /page not found/i }),
    ).toBeInTheDocument();
  });

  it("NotFound offers a way back home", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await renderApp({ route: "/does-not-exist" });
    expect(
      screen.getByRole("link", { name: /return home/i }),
    ).toHaveAttribute("href", "/");
  });
});
