import { describe, expect, it } from "vitest";
import { profile } from "./profile";

describe("profile", () => {
  it("exposes the approved research focus areas and public profile links", () => {
    expect(profile.focusAreas.map((area) => area.title)).toEqual([
      "Energy-based models",
      "Generative modeling",
      "Physics-informed learning"
    ]);
    expect(profile.role).toBe("Assistant Computational Scientist");
    expect(profile.links).toHaveLength(4);
  });
});
