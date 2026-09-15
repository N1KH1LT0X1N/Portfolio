import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// React 18 requires this flag for act() and for updates that happen inside
// fake-timer advances; without it every queued update logs a warning.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

afterEach(() => {
  cleanup();
});

// jsdom has no IntersectionObserver. ScrollReveal keeps its children at
// opacity 0 until the observer reports an intersection, so tests need this to
// fire immediately or nothing inside a ScrollReveal would ever be asserted on.
class ImmediateIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly scrollMargin = "";
  readonly thresholds: ReadonlyArray<number> = [];

  constructor(private readonly callback: IntersectionObserverCallback) {}

  observe(target: Element): void {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this,
    );
  }

  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

vi.stubGlobal("IntersectionObserver", ImmediateIntersectionObserver);

// jsdom implements neither, and both run during section navigation. These
// guards keep the file loadable for tests pinned to the node environment
// (src/test/repo-consistency.test.ts), where Element/window do not exist.
if (typeof Element !== "undefined") {
  Element.prototype.scrollIntoView = vi.fn();
}
if (typeof window !== "undefined") {
  window.scrollTo = vi.fn();
}

// next-themes reads matchMedia because ThemeProvider sets enableSystem.
vi.stubGlobal(
  "matchMedia",
  vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
);

// NeuralGrid paints to a 2D canvas context that jsdom does not provide. The
// component already guards on a null context, so this keeps it inert instead
// of logging a "not implemented" error on every render.
if (typeof HTMLCanvasElement !== "undefined") {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as never;
}
