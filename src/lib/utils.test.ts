import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges plain strings", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
    expect(cn("a", "b", "c")).toBe("a b c");
  });

  it("drops false, null and undefined", () => {
    expect(cn("px-4", false, null, undefined, "py-2")).toBe("px-4 py-2");
    expect(cn(false, null, undefined)).toBe("");
  });

  it("flattens arrays and object syntax", () => {
    expect(cn(["px-4", "py-2"])).toBe("px-4 py-2");
    expect(cn({ "px-4": true, "py-2": false, "mt-1": true })).toBe("px-4 mt-1");
    expect(cn(["a", ["b", { c: true, d: false }]])).toBe("a b c");
  });

  it("resolves conflicting Tailwind utilities, keeping the last", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
    expect(cn("px-2 py-1", "px-6")).toBe("py-1 px-6");
  });
});
