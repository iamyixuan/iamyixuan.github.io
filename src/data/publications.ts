import bibtex from "bibtex-parse-js";
import raw from "./publication.bib?raw";
import meta from "./publication-meta.json";

// publication.bib and publication-meta.json are copied from the CV repo
// (Curriculum_Vitae/publication.bib; meta = cvsetvenue + addtocategory in cv.tex).
// Replace both files to update the site.

export type Category = "journal" | "conference" | "workshop" | "preprint";

export type Publication = {
  key: string;
  title: string;
  authors: string[];
  venueTag: string;
  category: Category;
  year: number;
  href?: string;
};

export const categoryHeadings: Record<Category, string> = {
  journal: "Journal articles and book chapters",
  conference: "Refereed conference proceedings",
  workshop: "Refereed workshop papers",
  preprint: "Preprints and dissertation"
};

const clean = (s: string) => s.replace(/[{}]/g, "").replace(/\s+/g, " ").trim();

// "Sun, Yixuan" -> "Y. Sun"; names already in "First Last" order get the same treatment.
function shortName(name: string): string {
  const [family, given] = name.includes(",")
    ? name.split(",").map((p) => p.trim())
    : [name.trim().split(" ").slice(-1)[0], name.trim().split(" ").slice(0, -1).join(" ")];
  const initials = given.split(/[\s.]+/).filter(Boolean).map((g) => `${g[0]}.`).join(" ");
  return `${initials} ${family}`.trim();
}

type Meta = Record<string, { venue: string; category: Category }>;

export const publications: Publication[] = (bibtex.toJSON(raw) as any[])
  .map((entry, index) => {
    const tags = entry.entryTags as Record<string, string>;
    const m = (meta as Meta)[entry.citationKey];
    const url = tags.url ?? (tags.doi ? `https://doi.org/${tags.doi}` : undefined);
    return {
      index,
      key: entry.citationKey as string,
      title: clean(tags.title ?? ""),
      authors: clean(tags.author ?? "").split(/\s+and\s+/).map(shortName),
      venueTag: m?.venue ?? "",
      category: (m?.category ?? "preprint") as Category,
      year: Number(tags.year),
      href: url
    };
  })
  // Newest first; bib order breaks ties, as in the CV.
  .sort((a, b) => b.year - a.year || a.index - b.index)
  .map(({ index, ...rest }) => rest);

export function groupByCategory(entries: Publication[]): [Category, Publication[]][] {
  return (Object.keys(categoryHeadings) as Category[])
    .map((c) => [c, entries.filter((e) => e.category === c)] as [Category, Publication[]])
    .filter(([, list]) => list.length > 0);
}
