import { defineQuery } from "groq";

const headshotProjection = /* groq */ `headshot{ asset, alt, hotspot, crop, "lqip": asset->metadata.lqip }`;

const departmentProjection = /* groq */ `department->{ name, shortName, "slug": slug.current, sortOrder }`;

export const FACULTY_LIST_QUERY = defineQuery(`
  *[_type == "faculty" && defined(slug.current)]
  | order(department->sortOrder asc, sortOrder asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    designation,
    "department": ${departmentProjection},
    researchAreas,
    ${headshotProjection}
  }
`);

export const FACULTY_SLUGS_QUERY = defineQuery(`
  *[_type == "faculty" && defined(slug.current)].slug.current
`);

export const FACULTY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "faculty" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    designation,
    "department": ${departmentProjection},
    researchAreas,
    ${headshotProjection},
    qualifications,
    teachingExperienceYears,
    industryExperienceYears,
    bio,
    coursesTaught,
    "achievements": achievements[defined(title)] | order(year desc) { _key, kind, year, title, detail, link },
    email,
    googleScholarUrl,
    orcidUrl,
    scopusUrl
  }
`);

// ---- Page builder ----

const facultyCardProjection = /* groq */ `{
  _id,
  name,
  "slug": slug.current,
  designation,
  "department": ${departmentProjection},
  researchAreas,
  ${headshotProjection}
}`;

export const PAGE_SLUGS_QUERY = defineQuery(`
  *[_type == "page" && defined(slug.current)].slug.current
`);

export const PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    "template": coalesce(template, "standard"),
    intro,
    "seo": {
      "title": coalesce(seo.title, title, ""),
      "description": coalesce(seo.description, intro, ""),
      "image": seo.image,
      "noIndex": seo.noIndex == true
    },
    sections[] {
      ...,
      _type == "facultyHighlight" => {
        // Plain dereference keeps the editor's order; unpublished profiles come back null
        // and are dropped by the component.
        "faculty": faculty[]->${facultyCardProjection}
      }
    }
  }
`);
