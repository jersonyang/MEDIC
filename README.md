# MEDIC
Monitoring and Early Detection Infrastructure Crafter is a senior design project in aerial roadway inspection. This repository contains the public website and its interactive sample dashboard.

## About Us
<!-- Drag and drop your .mp4 file into the GitHub editor to generate this link -->
https://github.com/user-attachments/assets/83ead4d6-2be3-424e-a146-2797eab5260c

## Website Layout
| Page | Contents |
| --- | --- |
| Home | Embedded “We are MEDIC” introduction and eight clickable team profiles |
| `#team` | Direct link to the team on the homepage |
| `#/project` | Animated inspection concept, workflow, architecture, and development status |
| `#/demo` | Recorded software examples and an interactive illustration |
| `#/dashboard/overview` | Sample inspection map, filters, records, analytics, and CSV export |
| `#/sponsors` | L3Harris and the Stevens Department of Electrical and Computer Engineering |

## Update the existing site from GitHub

1. Extract the release ZIP on your computer. Open the extracted directory that contains `package.json`, `src`, and `public`.
2. Open [jersonyang/MEDIC](https://github.com/jersonyang/MEDIC) and choose **Add file → Upload files** from the repository root.
3. Drag the **contents** of that directory onto the upload area. One example of a correct path is `src/pages/Home.tsx`. Files uploaded with matching paths update the existing files. The ZIP has fewer than 100 files and contains the complete source.
4. Commit the update to the branch connected to your Vercel project. For a preview deployment, commit to a new branch and open a pull request if Vercel previews are enabled.

Vercel reads `vercel.json`, runs `npm run build`, and serves `dist`. The ZIP contains the source Vercel needs to generate the build output. The included GitHub Pages workflow also builds from source and supplies the repository base path when Pages is enabled.

## Local development

Use Node.js 22 or newer. Run these commands from the directory that contains `package.json`.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. To test data and interactions and build a production version, run `npm test` and `npm run build`. Use `npm run preview` to serve the built files locally.

## Update content

| File | What to edit |
| --- | --- |
| `src/data/team.ts` | Names, roles, biographies, optional project links, and portrait paths |
| `public/images/team` and `public/images/advisors` | Student and faculty photos |
| `src/pages/Home.tsx` | Homepage introduction and team layout |
| `src/pages/ProjectPages.tsx` | Project, demo introduction, and sponsor acknowledgment |
| `src/data/project.ts` and `src/data/progress.ts` | Program name, year, repository links, workflow, and milestones |
| `src/components/landing/SoftwarePreview.tsx` | Detection examples, captions, and screenshot credits |
| `src/data/demoInspections.ts` | Sample dashboard records |
| `src/styles/public.css` | Public page layout and responsive styles |

The public website uses hash navigation, so shared page links work on static hosts. Previous links including `#sponsors`, `#technology`, `#workflow`, and `#detection` go to the corresponding content.

## Detection software

The [Python detection project](https://github.com/marvinmody/M.E.D.I.C) contains the detector, Flask dashboard, storage, and export pipeline. The public website displays a recorded v3 photo analysis and an OpenCV simulation. The Python project currently uses YOLOv8n v4. All 12 findings in the public dashboard are synthetic. Model weights and hardware setup belong to the detection project.

See [source and asset notes](SOURCE_NOTES.md) for the original Google Site, photo credits, and licensing.
