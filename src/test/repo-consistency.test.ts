// @vitest-environment node
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { footerSectionIds, navLinks, personalInfo, sections } from "../data/portfolio-data";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (rel: string): string => readFileSync(join(root, rel), "utf8");

const indexHtml = read("index.html");
const portfolioHost = new URL(personalInfo.portfolio).host;

describe("repo consistency", () => {
  it("public/CNAME equals the host of personalInfo.portfolio", () => {
    expect(read("public/CNAME").trim()).toBe(portfolioHost);
  });

  it("index.html canonical, og:url and twitter:url equal personalInfo.portfolio", () => {
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(indexHtml)?.[1];
    const ogUrl = /<meta property="og:url" content="([^"]+)"/.exec(indexHtml)?.[1];
    const twitterUrl = /<meta name="twitter:url" content="([^"]+)"/.exec(indexHtml)?.[1];
    expect(canonical).toBe(personalInfo.portfolio);
    expect(ogUrl).toBe(personalInfo.portfolio);
    expect(twitterUrl).toBe(personalInfo.portfolio);
  });

  it("og:image and twitter:image point at files that exist in public/", () => {
    const patterns = [
      /<meta property="og:image" content="([^"]+)"/,
      /<meta name="twitter:image" content="([^"]+)"/,
    ];
    for (const pattern of patterns) {
      const url = pattern.exec(indexHtml)?.[1];
      expect(url).toBeDefined();
      const fileName = new URL(url as string).pathname.split("/").pop();
      expect(fileName).toBeTruthy();
      expect(
        existsSync(join(root, "public", fileName as string)),
        `public/${fileName} should exist`,
      ).toBe(true);
    }
  });

  it("declared og:image:width/height match the real PNG dimensions", () => {
    const declaredWidth = Number(
      /<meta property="og:image:width" content="(\d+)"/.exec(indexHtml)?.[1],
    );
    const declaredHeight = Number(
      /<meta property="og:image:height" content="(\d+)"/.exec(indexHtml)?.[1],
    );
    const png = readFileSync(join(root, "public", "og-image.png"));
    // PNG signature, then IHDR: width is a big-endian uint32 at byte 16,
    // height at byte 20.
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    const actualWidth = png.readUInt32BE(16);
    const actualHeight = png.readUInt32BE(20);
    expect(declaredWidth).toBe(actualWidth);
    expect(declaredHeight).toBe(actualHeight);
  });

  it("robots.txt declares a Sitemap pointing at personalInfo.portfolio + /sitemap.xml", () => {
    const robots = read("public/robots.txt");
    const sitemapLine = robots
      .split("\n")
      .find((line) => line.trimStart().startsWith("Sitemap:"));
    expect(sitemapLine, "robots.txt has no Sitemap: line").toBeDefined();
    expect(sitemapLine?.split(/\s+/)[1]).toBe(
      `${personalInfo.portfolio}/sitemap.xml`,
    );
  });

  it("every non-parameterised route appears in public/sitemap.xml", () => {
    const routesSource = read("src/routes.tsx");
    const paths = [...routesSource.matchAll(/path:\s*"([^"]+)"/g)]
      .map((match) => match[1])
      .filter((path) => path !== "*" && !path.includes(":"));
    expect(paths.length).toBeGreaterThan(0);

    const sitemapPath = join(root, "public", "sitemap.xml");
    expect(existsSync(sitemapPath), "public/sitemap.xml should exist").toBe(true);
    const sitemap = readFileSync(sitemapPath, "utf8");
    for (const path of paths) {
      expect(sitemap).toContain(
        `${personalInfo.portfolio}${path === "/" ? "/" : path}`,
      );
    }
  });

  it("package.json homepage equals personalInfo.portfolio", () => {
    const pkg = JSON.parse(read("package.json")) as { homepage?: string };
    expect(pkg.homepage).toBe(personalInfo.portfolio);
  });

  it("index.html JSON-LD sameAs stays in sync with personalInfo", () => {
    const block = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(
      indexHtml,
    )?.[1];
    expect(block, "index.html has no JSON-LD script").toBeDefined();
    const jsonLd = JSON.parse(block as string) as { sameAs?: string[] };
    expect(jsonLd.sameAs).toEqual(
      expect.arrayContaining([
        personalInfo.github,
        personalInfo.linkedin,
        personalInfo.huggingface,
      ]),
    );
  });

  it("every footerSectionIds entry resolves to a real section and #id href", () => {
    const sectionIds = new Set(sections.map((section) => section.id));
    const navHrefs = new Set(navLinks.map((link) => link.href));
    for (const id of footerSectionIds) {
      expect(sectionIds.has(id), `no sections entry for "${id}"`).toBe(true);
      expect(navHrefs.has(`#${id}`), `no navLinks href for "#${id}"`).toBe(true);
    }
  });
});
