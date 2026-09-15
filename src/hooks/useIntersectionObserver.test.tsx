import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { useIntersectionObserver } from "./useIntersectionObserver";

interface HarnessOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

// The global setup stubs IntersectionObserver to fire immediately, which is
// right for ScrollReveal but useless for testing this hook's real logic, so
// this suite installs a controllable stub that records everything and only
// reports intersections when the test says so.
class ControlledObserver {
  static instances: ControlledObserver[] = [];

  readonly observe = vi.fn();
  readonly unobserve = vi.fn();
  readonly disconnect = vi.fn();
  readonly takeRecords = vi.fn((): IntersectionObserverEntry[] => []);
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds: ReadonlyArray<number> = [];

  constructor(
    public readonly callback: IntersectionObserverCallback,
    public readonly options?: IntersectionObserverInit,
  ) {
    ControlledObserver.instances.push(this);
  }

  fire(isIntersecting: boolean, target: Element): void {
    this.callback(
      [{ isIntersecting, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

const Harness = ({ options }: { options?: HarnessOptions }) => {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>(options);
  return (
    <div ref={ref} data-testid="target">
      {isIntersecting ? "visible" : "hidden"}
    </div>
  );
};

const observer = (): ControlledObserver => {
  const instance = ControlledObserver.instances[0];
  if (!instance) throw new Error("no IntersectionObserver was constructed");
  return instance;
};

describe("useIntersectionObserver", () => {
  beforeEach(() => {
    ControlledObserver.instances = [];
    vi.stubGlobal("IntersectionObserver", ControlledObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("starts with isIntersecting false", () => {
    render(<Harness />);
    expect(screen.getByTestId("target")).toHaveTextContent("hidden");
    expect(observer().observe).toHaveBeenCalledWith(screen.getByTestId("target"));
  });

  it("flips to true when an intersection is reported", () => {
    render(<Harness />);
    act(() => observer().fire(true, screen.getByTestId("target")));
    expect(screen.getByTestId("target")).toHaveTextContent("visible");
  });

  it("with triggerOnce (default) unobserves after the first hit and never flips back", () => {
    render(<Harness />);
    const target = screen.getByTestId("target");
    act(() => observer().fire(true, target));
    expect(observer().unobserve).toHaveBeenCalledWith(target);
    act(() => observer().fire(false, target));
    expect(target).toHaveTextContent("visible");
  });

  it("with triggerOnce false flips back when the element leaves", () => {
    render(<Harness options={{ triggerOnce: false }} />);
    const target = screen.getByTestId("target");
    act(() => observer().fire(true, target));
    expect(target).toHaveTextContent("visible");
    act(() => observer().fire(false, target));
    expect(target).toHaveTextContent("hidden");
  });

  it("disconnects on unmount", () => {
    const { unmount } = render(<Harness />);
    unmount();
    expect(observer().disconnect).toHaveBeenCalledTimes(1);
  });

  it("passes threshold and rootMargin through to the observer", () => {
    render(<Harness options={{ threshold: 0.5, rootMargin: "10px" }} />);
    expect(observer().options).toEqual({ threshold: 0.5, rootMargin: "10px" });
  });
});
