import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { useKeyboardNavigation } from "./useKeyboardNavigation";

const Harness = () => {
  useKeyboardNavigation();
  return (
    <main>
      <section id="a" />
      <section id="b" />
      <section id="c" />
      <input aria-label="text input" />
      <textarea aria-label="text area" />
      <div data-testid="editable" contentEditable />
    </main>
  );
};

const rect = (top: number): DOMRect =>
  ({
    top,
    bottom: top,
    left: 0,
    right: 0,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    toJSON: () => ({}),
  }) as DOMRect;

// getBoundingClientRect returns all zeros in jsdom, which would pin the
// "closest section" computation to the first section, so each section gets a
// distinct top to drive real scenarios.
const setTops = (tops: Record<string, number>) => {
  for (const [id, top] of Object.entries(tops)) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`missing section #${id}`);
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue(rect(top));
  }
};

const scrollSpyOn = (id: string) => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing section #${id}`);
  return vi.spyOn(el, "scrollIntoView");
};

const pressKey = (key: string, target?: Element) => {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
  });
  (target ?? window).dispatchEvent(event);
  return event;
};

describe("useKeyboardNavigation", () => {
  it("ArrowDown from section 0 scrolls section 1 into view", () => {
    render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyB = scrollSpyOn("b");
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(spyB).toHaveBeenCalledTimes(1);
  });

  it("ArrowUp from section 1 scrolls section 0 into view", () => {
    render(<Harness />);
    setTops({ a: -500, b: 0, c: 500 });
    const spyA = scrollSpyOn("a");
    fireEvent.keyDown(window, { key: "ArrowUp" });
    expect(spyA).toHaveBeenCalledTimes(1);
  });

  it("Home scrolls to the first section and End to the last", () => {
    render(<Harness />);
    setTops({ a: -1000, b: -500, c: 0 });
    const spyA = scrollSpyOn("a");
    const spyC = scrollSpyOn("c");
    fireEvent.keyDown(window, { key: "End" });
    expect(spyC).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: "Home" });
    expect(spyA).toHaveBeenCalledTimes(1);
  });

  it("PageDown and PageUp behave like ArrowDown and ArrowUp", () => {
    render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyA = scrollSpyOn("a");
    const spyB = scrollSpyOn("b");
    fireEvent.keyDown(window, { key: "PageDown" });
    expect(spyB).toHaveBeenCalledTimes(1);
    setTops({ a: -500, b: 0, c: 1000 });
    fireEvent.keyDown(window, { key: "PageUp" });
    expect(spyA).toHaveBeenCalledTimes(1);
  });

  it("clamps at the edges: ArrowUp on the first section stays on it", () => {
    render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyA = scrollSpyOn("a");
    const spyB = scrollSpyOn("b");
    fireEvent.keyDown(window, { key: "ArrowUp" });
    expect(spyA).toHaveBeenCalledTimes(1);
    expect(spyB).not.toHaveBeenCalled();
  });

  it("clamps at the edges: ArrowDown on the last section stays on it", () => {
    render(<Harness />);
    setTops({ a: -1000, b: -500, c: 0 });
    const spyC = scrollSpyOn("c");
    const spyB = scrollSpyOn("b");
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(spyC).toHaveBeenCalledTimes(1);
    expect(spyB).not.toHaveBeenCalled();
  });

  it("does not hijack typing in inputs, textareas or contentEditable", () => {
    const { getByLabelText, getByTestId } = render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyB = scrollSpyOn("b");
    const editable = getByTestId("editable");
    // jsdom's isContentEditable is unreliable; the hook reads this property,
    // so set it directly to model a real editable element.
    Object.defineProperty(editable, "isContentEditable", {
      value: true,
      configurable: true,
    });

    for (const target of [
      getByLabelText("text input"),
      getByLabelText("text area"),
      editable,
    ]) {
      const event = pressKey("ArrowDown", target);
      expect(event.defaultPrevented).toBe(false);
    }
    expect(spyB).not.toHaveBeenCalled();
  });

  it("ignores unrelated keys", () => {
    render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyA = scrollSpyOn("a");
    const spyB = scrollSpyOn("b");
    const spyC = scrollSpyOn("c");
    fireEvent.keyDown(window, { key: "a" });
    expect(spyA).not.toHaveBeenCalled();
    expect(spyB).not.toHaveBeenCalled();
    expect(spyC).not.toHaveBeenCalled();
  });

  it("removes the listener on unmount", () => {
    const { unmount } = render(<Harness />);
    setTops({ a: 0, b: 500, c: 1000 });
    const spyB = scrollSpyOn("b");
    unmount();
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(spyB).not.toHaveBeenCalled();
  });
});
