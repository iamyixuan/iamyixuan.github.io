import { describe, expect, it } from "vitest";
import { groupPublicationsByYear, publications } from "./publications";

describe("publications", () => {
  it("contains the complete imported Scholar record and groups newest years first", () => {
    expect(publications).toHaveLength(32);
    expect([...groupPublicationsByYear(publications).keys()]).toEqual([2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018]);
  });
});
