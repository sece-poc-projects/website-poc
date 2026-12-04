// Sample data for SANITY_OFFLINE_FIXTURES=1 (local development without network access).
// Mirrors the dummy documents seeded in the Sanity "production" dataset.
import type { FacultyCard, FacultyProfile } from "./types";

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
