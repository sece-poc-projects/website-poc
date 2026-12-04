// Sample data for SANITY_OFFLINE_FIXTURES=1 (local development without network access).
// Mirrors the dummy documents seeded in the Sanity "production" dataset.
import type { FacultyCard, FacultyProfile, PageDoc } from "./types";

const dept = (name: string, shortName: string, sortOrder: number) => ({
  name,
  shortName,
  slug: shortName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  sortOrder,
});

const CSE = dept("Computer Science and Engineering", "CSE", 10);
const ECE = dept("Electronics and Communication Engineering", "ECE", 30);
const MECH = dept("Mechanical Engineering", "Mechanical", 50);

export const fixtureProfiles: FacultyProfile[] = [
  {
    _id: "fixture-1",
    name: "Dr. Faculty Name One",
    slug: "dr-faculty-name-one",
    designation: "Professor and Head",
    department: CSE,
    researchAreas: ["Machine learning", "Computer vision"],
    headshot: null,
    qualifications: "Ph.D., M.E., B.E. (placeholder)",
    teachingExperienceYears: 20,
    industryExperienceYears: 3,
    bio: [
      {
        _key: "b1",
        _type: "block",
        style: "normal",
        markDefs: [],
        children: [
          {
            _key: "s1",
            _type: "span",
            marks: [],
            text: "Placeholder biography. Where the faculty member studied, their teaching focus and the courses they lead.",
          },
        ],
      },
    ],
    coursesTaught: ["Placeholder course 1", "Placeholder course 2"],
    achievements: [
      { _key: "a1", kind: "award", year: 2026, title: "Placeholder: best teacher award", detail: "Awarding body" },
      { _key: "a2", kind: "patent", year: 2025, title: "Placeholder: patent title", detail: "Application number, status" },
      { _key: "a3", kind: "publication", year: 2025, title: "Placeholder: journal paper title", detail: "Journal, indexing" },
    ],
    email: "name@example.edu",
    googleScholarUrl: null,
    orcidUrl: null,
    scopusUrl: null,
  },
  {
    _id: "fixture-2",
    name: "Faculty Name Two",
    slug: "faculty-name-two",
    designation: "Assistant Professor",
    department: CSE,
    researchAreas: ["Cloud computing"],
    headshot: null,
  },
  {
    _id: "fixture-3",
    name: "Dr. Faculty Name Three",
    slug: "dr-faculty-name-three",
    designation: "Professor and Head",
    department: ECE,
    researchAreas: ["Embedded systems"],
    headshot: null,
  },
  {
    _id: "fixture-4",
    name: "Faculty Name Four",
    slug: "faculty-name-four",
    designation: "Associate Professor",
    department: MECH,
    researchAreas: ["Robotics"],
    headshot: null,
  },
];

export const fixtureCards: FacultyCard[] = fixtureProfiles.map((p) => ({
  _id: p._id,
  name: p.name,
  slug: p.slug,
  designation: p.designation,
  department: p.department,
  researchAreas: p.researchAreas,
  headshot: p.headshot,
}));

const textBlock = (key: string, text: string, style = "normal") => ({
  _key: key,
  _type: "block",
  style,
  markDefs: [],
  children: [{ _key: `${key}s`, _type: "span", marks: [], text }],
});

export const fixturePages: PageDoc[] = [
  {
    _id: "fixture-page-about",
    title: "About SECE",
    slug: "about",
    template: "standard",
    intro: "Placeholder: one line introducing the college.",
    seo: { title: "About SECE", description: "Placeholder description.", noIndex: false },
    sections: [
      {
        _key: "s1",
        _type: "richText",
        heading: "Our story",
        body: [textBlock("t1", "Placeholder paragraph about the college history."), textBlock("t2", "Placeholder subheading", "h3")],
      },
      {
        _key: "s2",
        _type: "stats",
        heading: "SECE in numbers",
        items: [
          { _key: "a", value: "00", label: "Placeholder figure one" },
          { _key: "b", value: "00%", label: "Placeholder figure two" },
          { _key: "c", value: "000+", label: "Placeholder figure three" },
        ],
        source: "Dummy values",
      },
      {
        _key: "s3",
        _type: "cardGrid",
        heading: "What we offer",
        cards: [
          { _key: "c1", title: "Placeholder card one", body: "Short description.", link: { label: "Read more", href: "/faculty" } },
          { _key: "c2", title: "Placeholder card two", body: "Short description." },
          { _key: "c3", title: "Placeholder card three", body: "Short description." },
        ],
      },
      {
        _key: "s4",
        _type: "faq",
        heading: "Frequently asked questions",
        items: [{ _key: "q1", question: "Placeholder question?", answer: "Placeholder answer." }],
      },
      { _key: "s5", _type: "facultyHighlight", heading: "Meet some of our faculty", faculty: fixtureCards.slice(0, 3) },
      {
        _key: "s6",
        _type: "cta",
        heading: "Admissions for 2027–28 are open",
        body: "Placeholder: dates and helpline.",
        buttons: [{ _key: "b1", label: "Apply now", href: "/#admissions" }],
        tone: "marigold",
      },
    ],
  },
  {
    _id: "fixture-page-landing",
    title: "Admissions",
    slug: "admissions-test",
    template: "landing",
    seo: { title: "Admissions", description: "", noIndex: false },
    sections: [
      {
        _key: "h1",
        _type: "hero",
        heading: "Admissions 2027–28",
        intro: "Placeholder introduction for the admissions page.",
        buttons: [{ _key: "b", label: "Apply now", href: "/#admissions" }],
      },
    ],
  },
];
