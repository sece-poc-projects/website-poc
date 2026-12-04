// DUMMY CONTENT for the homepage POC.
// Every value here is a placeholder. Replace from the WordPress / Elementor export
// and have the content owner (college marketing) confirm facts before launch.

export type Img = { src: string; alt: string; width: number; height: number };

const ph = (name: string, alt: string, width: number, height: number): Img => ({
  src: `/images/placeholder/${name}.svg`,
  alt,
  width,
  height,
});

export const college = {
  shortName: "SECE",
  name: "Sri Eshwar College of Engineering",
  city: "Coimbatore",
  address: "Placeholder address line, Coimbatore, Tamil Nadu 000 000",
  phone: "+91 00000 00000",
  email: "info@example.edu",
  logo: ph("logo", "SECE logo", 220, 56),
};

export const utilityLinks = [
  { label: "Student portal", href: "#" },
  { label: "Alumni", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Campus tour", href: "#" },
];

export const mainNav = [
  { label: "About", href: "/#about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Admissions", href: "/#admissions" },
  { label: "Faculty", href: "/faculty" },
  { label: "Placements", href: "/#placements" },
  { label: "Campus life", href: "/#campus-life" },
  { label: "News", href: "/#news" },
];

export const hero = {
  heading: "Engineers who build what Coimbatore makes next",
  body: "Placeholder introduction. Two sentences on what makes the college distinct, written by the marketing team. Keep it under 40 words so it reads on a phone.",
  primaryCta: { label: "Apply for 2027", href: "#admissions" },
  secondaryCta: { label: "Explore programmes", href: "#programmes" },
  image: ph("hero-campus", "Students walking across the main campus (placeholder)", 1600, 1100),
  facts: [
    { label: "Autonomous institution", detail: "Placeholder: affiliation" },
    { label: "Accreditation", detail: "Placeholder: grade and body" },
    { label: "Ranking", detail: "Placeholder: NIRF or other" },
  ],
};

export const admissions = {
  heading: "Admissions for 2027–28 are open",
  body: "Placeholder: dates for counselling, last date to apply and the helpline hours.",
  actions: [
    { label: "Apply now", href: "#", primary: true },
    { label: "Download brochure", href: "#", primary: false },
    { label: "Talk to a counsellor", href: "#", primary: false },
  ],
};

export type Programme = { name: string; duration: string; seats?: string };

export const programmes: { id: string; label: string; intro: string; items: Programme[] }[] = [
  {
    id: "ug",
    label: "Undergraduate",
    intro: "Placeholder: one line on the four-year B.E. and B.Tech programmes.",
    items: [
      { name: "B.E. Computer Science and Engineering", duration: "4 years" },
      { name: "B.E. CSE (Artificial Intelligence and Machine Learning)", duration: "4 years" },
      { name: "B.E. CSE (Cyber Security)", duration: "4 years" },
      { name: "B.Tech Information Technology", duration: "4 years" },
      { name: "B.Tech Artificial Intelligence and Data Science", duration: "4 years" },
      { name: "B.E. Electronics and Communication Engineering", duration: "4 years" },
      { name: "B.E. Electrical and Electronics Engineering", duration: "4 years" },
      { name: "B.E. Mechanical Engineering", duration: "4 years" },
      { name: "B.E. Civil Engineering", duration: "4 years" },
    ],
  },
  {
    id: "pg",
    label: "Postgraduate",
    intro: "Placeholder: one line on M.E. and MBA programmes.",
    items: [
      { name: "M.E. Computer Science and Engineering", duration: "2 years" },
      { name: "M.E. Embedded Systems", duration: "2 years" },
      { name: "Master of Business Administration", duration: "2 years" },
    ],
  },
  {
    id: "phd",
    label: "Research",
    intro: "Placeholder: one line on doctoral programmes and research centres.",
    items: [
      { name: "Ph.D. Computer Science and Engineering", duration: "Full-time or part-time" },
      { name: "Ph.D. Electronics and Communication Engineering", duration: "Full-time or part-time" },
      { name: "Ph.D. Mechanical Engineering", duration: "Full-time or part-time" },
    ],
  },
];

export const why = {
  heading: "Why students choose SECE",
  items: [
    {
      title: "Learning in working labs",
      body: "Placeholder: how lab hours and industry projects are built into each semester.",
      image: ph("why-labs", "Students working on a project in a lab (placeholder)", 1200, 900),
    },
    {
      title: "Research with industry",
      body: "Placeholder: research centres, funded projects and industry partners.",
      image: ph("why-research", "Research centre (placeholder)", 1200, 900),
    },
    {
      title: "Start something of your own",
      body: "Placeholder: the incubator, funding support and student startups.",
      image: ph("why-incubator", "Startup incubator workspace (placeholder)", 1200, 900),
    },
    {
      title: "A campus to live on",
      body: "Placeholder: hostels, dining, transport routes and student support.",
      image: ph("why-hostel", "Hostel and dining hall (placeholder)", 1200, 900),
    },
  ],
};

export const placements = {
  heading: "Placements",
  body: "Placeholder: one paragraph on the training and placement cell. Figures below are dummy values until the placement office confirms them.",
  figures: [
    { value: "00%", label: "Students placed, batch of 2026 (dummy)" },
    { value: "₹00 LPA", label: "Highest offer (dummy)" },
    { value: "000+", label: "Recruiters on campus (dummy)" },
  ],
  recruiters: Array.from({ length: 12 }, (_, i) =>
    ph(`recruiter-${i + 1}`, `Recruiter logo ${i + 1} (placeholder)`, 240, 96),
  ),
  cta: { label: "See placement records", href: "#" },
};

export const news = {
  heading: "News",
  items: [
    {
      date: "2026-11-28",
      title: "Placeholder news headline about a student achievement",
      summary: "One-line summary of the news item goes here.",
      href: "#",
      image: ph("news-1", "News photo (placeholder)", 1200, 800),
    },
    {
      date: "2026-11-20",
      title: "Placeholder headline about a research grant or patent",
      summary: "One-line summary of the news item goes here.",
      href: "#",
      image: ph("news-2", "News photo (placeholder)", 1200, 800),
    },
    {
      date: "2026-11-12",
      title: "Placeholder headline about an industry partnership",
      summary: "One-line summary of the news item goes here.",
      href: "#",
      image: ph("news-3", "News photo (placeholder)", 1200, 800),
    },
  ],
};

export const events = {
  heading: "Upcoming events",
  items: [
    { date: "2026-12-12", title: "Placeholder: national technical symposium", place: "Main auditorium" },
    { date: "2026-12-18", title: "Placeholder: admissions open house", place: "Admissions office" },
    { date: "2027-01-08", title: "Placeholder: hackathon, 24 hours", place: "Innovation centre" },
    { date: "2027-01-22", title: "Placeholder: alumni meet", place: "Convention hall" },
  ],
};

export const campusLife = {
  heading: "Life on campus",
  body: "Placeholder: clubs, sports, festivals and the things students talk about after they graduate.",
  images: [
    ph("campus-1", "Students playing on the sports ground (placeholder)", 1200, 1500),
    ph("campus-2", "Cultural festival on stage (placeholder)", 1200, 800),
    ph("campus-3", "Student club meeting (placeholder)", 1200, 800),
    ph("campus-4", "Central library reading hall (placeholder)", 1200, 800),
  ],
  quote: {
    text: "Placeholder alumni quote. One or two sentences in the graduate's own words about what the college gave them.",
    name: "Alumni name",
    role: "Batch of 20XX, current role and company",
    image: ph("alumni", "Alumni portrait (placeholder)", 800, 800),
  },
};

export const footer = {
  groups: [
    {
      heading: "Explore",
      links: ["About the college", "Leadership", "Departments", "Research centres", "Library"],
    },
    {
      heading: "Students",
      links: ["Admissions", "Fees and scholarships", "Examinations", "Hostel", "Transport"],
    },
    {
      heading: "Disclosures",
      links: [
        "AICTE mandatory disclosure",
        "NIRF",
        "NAAC",
        "Anti-ragging",
        "Grievance redressal",
        "RTI",
      ],
    },
  ],
};
