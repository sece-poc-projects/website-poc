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

// ---- Page builder ----

export type SanityPictureSource = SanityImage & { caption?: string | null };

export type LinkItem = { _key?: string; label: string; href: string };

type SectionBase = { _key: string };

export type HeroSection = SectionBase & {
  _type: "hero";
  heading: string;
  intro?: string | null;
  image?: SanityPictureSource | null;
  buttons?: LinkItem[] | null;
};

export type RichTextSection = SectionBase & {
  _type: "richText";
  heading?: string | null;
  body: PortableTextBlock[];
};

export type StatsSection = SectionBase & {
  _type: "stats";
  heading?: string | null;
  items: { _key: string; value: string; label: string }[];
  source?: string | null;
};

export type CardGridSection = SectionBase & {
  _type: "cardGrid";
  heading?: string | null;
  intro?: string | null;
  cards: { _key: string; title: string; body?: string | null; image?: SanityPictureSource | null; link?: LinkItem | null }[];
};

export type ImageGallerySection = SectionBase & {
  _type: "imageGallery";
  heading?: string | null;
  images: (SanityPictureSource & { _key: string })[];
};

export type FaqSection = SectionBase & {
  _type: "faq";
  heading?: string | null;
  items: { _key: string; question: string; answer: string }[];
};

export type CtaSection = SectionBase & {
  _type: "cta";
  heading: string;
  body?: string | null;
  buttons: LinkItem[];
  tone?: "marigold" | "indigo" | null;
};

export type FacultyHighlightSection = SectionBase & {
  _type: "facultyHighlight";
  heading?: string | null;
  faculty: (FacultyCard | null)[] | null;
};

export type PageSection =
  | HeroSection
  | RichTextSection
  | StatsSection
  | CardGridSection
  | ImageGallerySection
  | FaqSection
  | CtaSection
  | FacultyHighlightSection;

export type PageDoc = {
  _id: string;
  title: string;
  slug: string;
  template: "standard" | "landing";
  intro?: string | null;
  seo: { title: string; description: string; image?: SanityImage | null; noIndex: boolean };
  sections: PageSection[] | null;
};
