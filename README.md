# MEDIC · Roadway Intelligence

A light-mode project website for **Monitoring and Early Detection Infrastructure Crafter**, a Stevens Institute of Technology senior design project.

- Website source: https://github.com/jersonyang/MEDIC
- Detection software: https://github.com/marvinmody/M.E.D.I.C
- Original site: https://sites.google.com/stevens.edu/medic/home

## What changed

- Permanent light mode across the homepage, dashboard, charts, map controls, menus, and dialogs. White surfaces, navy text, and restrained red accents.
- Six team members with their original photos and confirmed majors: Joshua An, Jacoby Blanke, Shaun George, Tyler Kometani, Marvin Mody, and Jerson Yang.
- Professor Hong Man retained as Faculty Advisor; Professor Kevin Lu added as Senior Design Advisor, with portraits for both.
- L3Harris sponsorship added alongside the Stevens ECE Department: $2,000 approved funding through the 2026–2027 Senior Design Mentor Program, with planned mentor pairing, technical kickoff, and periodic design reviews.
- Recorded software previews from the detection repository, an enlarged-image dialog, and the existing interactive illustration clearly identified as synthetic.
- Updated technology and progress descriptions to reflect the Python software prototype while distinguishing planned hardware work and field validation.
- Dashboard samples now use the detector's two reported categories: potholes and pavement cracks. Severity labels are Low, Moderate, and High. All 12 records remain fictional.
- Replaced the old CARTO tile endpoint, which displayed an API-key watermark, with standard OpenStreetMap tiles and visible attribution. Interactive fallback markers remain available if tiles fail.

## Test locally

Extract the ZIP and open a terminal in the `MEDIC` folder (the one containing `package.json`). Use Node.js 22 or newer, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, normally **http://127.0.0.1:5173/**. To open the sample dashboard, use **http://127.0.0.1:5173/#/dashboard/overview**.

Do not double-click `index.html`: this is a Vite application and needs a local server or the deployed production build.

```sh
npm test        # Data and interaction tests
npm run build   # TypeScript check and production build
npm run preview # Serve dist/ locally
```

The test command uses Node's built-in test runner with the tsx import hook; it does not require the tsx CLI's IPC socket.

## Replace the current website

Copy the contents of this project's `MEDIC` folder into the working copy of `jersonyang/MEDIC`. Keep the repository's `.git` directory. Include `public/images`, the updated source, `package.json`, and `package-lock.json`. Do not copy `node_modules` or build output into Git.

### Vercel

Use the existing project connected to `jersonyang/MEDIC`, or import that repository as a Vite project:

- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Leave `VITE_BASE_PATH` unset for a root-domain deployment.

The existing `vercel.json` is included. No API keys, database, or environment variables are needed for this public website. Push the source changes to trigger the deployment configured for your project.

### GitHub Pages

The included `.github/workflows/deploy.yml` tests, builds, and deploys on pushes to `main`. Set **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow obtains the correct repository base path automatically.

For a manual project-path build:

```sh
VITE_BASE_PATH=/MEDIC/ npm run build
```

On Windows PowerShell:

```powershell
$env:VITE_BASE_PATH = '/MEDIC/'
npm run build
Remove-Item Env:VITE_BASE_PATH
```

Navigation uses hash routes and section anchors, so dashboard refreshes work on static hosting. Images, fonts, and screenshots are bundled locally and use Vite's base path. The map is the only third-party runtime asset service.

## Content editing

| File | Purpose |
| --- | --- |
| `src/data/team.ts` | Team names, majors, photo paths, and advisors |
| `public/images/team/` | Original student portraits |
| `public/images/advisors/` | Faculty portraits |
| `src/pages/Home.tsx` | Homepage and sponsor wording |
| `src/data/project.ts` | Repository links, academic year, workflow, architecture |
| `src/data/progress.ts` | Development status descriptions |
| `src/components/landing/SoftwarePreview.tsx` | Recorded previews, captions, and source links |
| `public/images/demo/` | Unmodified screenshots from the detection repository |
| `src/data/demoInspections.ts` | The shared synthetic dashboard dataset |
| `src/styles/global.css` | Light design, component styles, responsive layouts |

The team cards use majors from the original site, not inferred project assignments. Jacoby's original photo is only 119 × 124 pixels; a higher-resolution replacement at the same path will improve its sharpness. No portraits were generated or retouched.

L3Harris is presented as a text acknowledgment, not a recreated official logo. The mentor is not named because the supplied sponsorship message says pairing is planned. The program year follows that message: 2026–2027.

## Website demo versus detection application

This React site does **not** run Python, load model weights, or contact the Flask backend. Its public dashboard is an interactive demonstration with synthetic data, filters, map selection, charts, record details, and CSV export.

The separate detection repository implements the processing pipeline, Flask application, SQLite storage, synchronization, and reports. Its current documentation identifies `medic-yolov8n-v4`; the committed photo-analysis screenshot shows an earlier v3 run and is labeled accordingly. The simulated-mission screenshot uses the OpenCV baseline. Neither screenshot is presented as this website running live inference.

Trained `.pt` files are not included in the repository or this ZIP. Follow the detection repository's current setup instructions to run it, and obtain the team's trained model separately for real-photo analysis. Repository-reported evaluation numbers are not reproduced as certified field performance. The team's hardware and operating conditions still require validation.

`ApiInspectionProvider` remains an explicit, inactive placeholder. Connecting a deployed detector requires an API adapter, response validation, appropriate access controls, hosting for Python, and CORS configuration. GitHub Pages only hosts static files.

## Validation

The delivered revision was checked with:

- 15 automated data/interaction tests, including filtering, CSV export, marker selection, offline tile fallback, record details, charts, workflow keyboard controls, mobile navigation, and the new preview selector/dialog.
- TypeScript and production builds.
- Rendered desktop, phone, and tablet-width checks in Chrome, including portrait loading, demo controls, light map tiles, mobile menus, and horizontal overflow.
- Asset checks for a `/MEDIC/` build path.

See `SOURCE_NOTES.md` for asset provenance and attribution.
