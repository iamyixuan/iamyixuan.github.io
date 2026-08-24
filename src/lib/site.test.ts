import { describe, expect, it } from "vitest";
import { getNavigation } from "./site";

describe("getNavigation", () => {
  it("marks only the matching route as current", () => {
    expect(getNavigation("/research/")).toEqual([
      { href: "/", label: "Home", current: false },
      { href: "/research/", label: "Research & Work", current: true },
      { href: "/publications/", label: "Publications", current: false },
      { href: "/cv/", label: "CV", current: false }
    ]);
  });
});
