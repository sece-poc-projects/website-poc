// Generates labelled SVG placeholder images for the homepage POC.
// Each label tells the content team which real photo replaces it, and at what size.
// Run: node scripts/make-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "public/images/placeholder");
mkdirSync(outDir, { recursive: true });

const images = [
  ["hero-campus", 1600, 1100, "Hero photo: students on campus"],
  ["why-labs", 1200, 900, "Photo: students in a lab"],
  ["why-research", 1200, 900, "Photo: research centre"],
  ["why-incubator", 1200, 900, "Photo: startup incubator"],
  ["why-hostel", 1200, 900, "Photo: hostel and dining"],
  ["news-1", 1200, 800, "News photo 1"],
  ["news-2", 1200, 800, "News photo 2"],
  ["news-3", 1200, 800, "News photo 3"],
  ["campus-1", 1200, 1500, "Campus life: sports"],
  ["campus-2", 1200, 800, "Campus life: cultural fest"],
  ["campus-3", 1200, 800, "Campus life: clubs"],
  ["campus-4", 1200, 800, "Campus life: library"],
  ["alumni", 800, 800, "Alumni portrait"],
];

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const [name, w, h, label] of images) {
  const fs = Math.round(Math.min(w, h) / 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(label)}">
  <defs>
    <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#D5DBE8" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="#EDF0F6"/>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#C9D0E0" stroke-width="2"/>
  <rect x="${w / 2 - fs * 9}" y="${h / 2 - fs * 1.9}" width="${fs * 18}" height="${fs * 3.8}" rx="6" fill="#FFFFFF" stroke="#2E3A8C" stroke-width="2"/>
  <text x="50%" y="${h / 2 - fs * 0.15}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fs}" font-weight="700" fill="#14213D">${escape(label)}</text>
  <text x="50%" y="${h / 2 + fs * 1.25}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(fs * 0.75)}" fill="#4A5470">${w} × ${h} px placeholder</text>
</svg>
`;
  writeFileSync(join(outDir, `${name}.svg`), svg);
}

// Logo placeholder (wordmark slot) and recruiter logo slots.
writeFileSync(
  join(outDir, "logo.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="56" viewBox="0 0 220 56" role="img" aria-label="College logo placeholder">
  <rect x="1" y="1" width="54" height="54" rx="8" fill="#2E3A8C"/>
  <text x="28" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">LOGO</text>
  <text x="66" y="25" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#14213D">SECE</text>
  <text x="66" y="44" font-family="Arial, sans-serif" font-size="11" fill="#4A5470">Logo SVG goes here</text>
</svg>
`,
);

for (let i = 1; i <= 12; i++) {
  writeFileSync(
    join(outDir, `recruiter-${i}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="96" viewBox="0 0 240 96" role="img" aria-label="Recruiter logo ${i} placeholder">
  <rect width="240" height="96" fill="#FFFFFF"/>
  <text x="120" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#8A93AB">Recruiter logo ${i}</text>
</svg>
`,
  );
}

console.log(`Wrote placeholders to ${outDir}`);
