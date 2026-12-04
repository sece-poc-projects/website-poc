// Shapes returned by the GROQ queries in ./queries.ts.
// Hand-written for the POC; replace with Sanity TypeGen output when the schema settles.

export type SanityImage = {
  asset?: { _ref: string; _type: "reference" };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  lqip?: string | null;
};

export type DepartmentRef = {
  name: string;
  shortName: string;
  slug: string;
  sortOrder?: number | null;
};

export type FacultyCard = {
  _id: string;
  name: string;
  slug: string;
  designation: string;
  department: DepartmentRef | null;
  researchAreas: string[] | null;
  headshot: SanityImage | null;
};

export type AchievementKind = "award" | "patent" | "publication" | "grant";

export type Achievement = {
  _key: string;
  kind: AchievementKind;
  year: number;
  title: string;
  detail?: string | null;
  link?: string | null;
};

// Portable Text blocks, kept loose: rendered by @portabletext/react.
export type PortableTextBlock = {
  _key: string;
  _type: string;
  [key: string]: unknown;
};

export type FacultyProfile = FacultyCard & {
  qualifications?: string | null;
  teachingExperienceYears?: number | null;
  industryExperienceYears?: number | null;
  bio?: PortableTextBlock[] | null;
  coursesTaught?: string[] | null;
  achievements?: Achievement[] | null;
  email?: string | null;
  googleScholarUrl?: string | null;
  orcidUrl?: string | null;
  scopusUrl?: string | null;
};
