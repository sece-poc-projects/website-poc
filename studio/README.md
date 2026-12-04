# SECE content studio (Sanity)

The editing app for faculty profiles and departments. Content lives in the Sanity
project `sece-poc` (`nh24j5w4`), dataset `production`. The website in the repo root
reads published content from it.

## Run locally

```bash
cd studio
npm install
npm run dev        # http://localhost:3333, sign in with your Sanity account
```

## Host it

Pick one:

- **Vercel (recommended for this POC):** in Vercel, add a second project from this repo with
  **Root Directory `studio`**. `vercel.json` here sets the build (`npm run build`, output `dist`)
  and security headers. Any `*-aiuxdesignr-5660.vercel.app` address is already allowed in
  Sanity's CORS settings, so sign-in works straight away.
- **Sanity hosting:** run `npx sanity deploy` from this folder and choose a hostname such as
  `sece-poc` (the Studio is then at `https://sece-poc.sanity.studio`).

## Who can sign in

Only members of the Sanity project. Invite editors at
https://www.sanity.io/manage/project/nh24j5w4/members with the **Editor** role.

## Content model

| Type | What it holds |
| --- | --- |
| `faculty` | Headshot (with hotspot and required alt text), name, page address, designation, department, qualifications, experience, research areas, biography, courses, achievements, email and research profile links |
| `department` | Name, short name (used on filters), page address, sort order |
| `achievement` (object) | Kind (award, patent, publication, funded project), year, title, detail, optional link |

Schema files are in `schemaTypes/`. The sidebar layout is in `structure.ts`.
