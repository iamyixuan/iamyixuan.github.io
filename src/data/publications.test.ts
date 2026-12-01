import { describe, expect, it } from "vitest";
import { groupByCategory, publications } from "./publications";

describe("publications", () => {
  it("parses the CV bibliography with a venue tag and category on every entry", () => {
    expect(publications.length).toBeGreaterThan(30);
    expect(publications.every((p) => p.title && p.year && p.authors.length > 0)).toBe(true);
    expect(publications.filter((p) => !p.venueTag)).toEqual([]);
  });

  it("lists the AAAI 2027 paper as a conference paper, newest first", () => {
    const aaai = publications.find((p) => p.key === "sun2026composing");
    expect(aaai).toMatchObject({ venueTag: "AAAI 2027", category: "conference" });
    expect(groupByCategory(publications).find(([c]) => c === "conference")![1][0].key).toBe("sun2026composing");
  });
});
