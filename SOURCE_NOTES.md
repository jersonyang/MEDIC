# Source and asset notes

## Website baseline

The uploaded `MEDIC-main.zip` matches the public website tree at commit `3aa2451c968bc4718f91b9a6bcd2bc5db0245240` in https://github.com/jersonyang/MEDIC.

## Team and faculty

- Six student names, majors, and original portraits: https://sites.google.com/stevens.edu/medic/home
- Existing faculty advisor Professor Hong Man and his portrait: the original Google Site above.
- Professor Kevin Lu's Senior Design Advisor role: user instruction.
- Kevin Lu portrait: https://www.stevens.edu/profile/klu2

Photos are unmodified source images. CSS fits them into consistent frames; it does not alter the original files. Faculty and student portraits retain their owners' rights. Year-in-program labels from the old page were omitted to avoid carrying forward stale dates. No individual project responsibilities were inferred.

## Sponsorship

The user supplied the L3Harris award notice: $2,000 approved funding, 2026–2027 Stevens Senior Design Mentor Program, planned mentor pairing, kickoff, and periodic design reviews. The website summarizes those facts without publishing the email itself or claiming a mentor is already assigned. The original ECE Department sponsorship is retained.

## Detection software and screenshots

Repository: https://github.com/marvinmody/M.E.D.I.C

Reviewed revision: `a31b0b8df9e8355b993ee01fc970a0066f9da9c8`.

Reviewed sources included README.md, models/README.md, detector loading and YOLO/baseline code, severity measurement, pipeline, and Flask API implementation. Documentation describes the current model as medic-yolov8n-v4. We did not obtain weights, rerun training, or independently validate the repository's reported performance.

Unmodified files copied into `public/images/demo/`:

- `photos.jpg` from `docs/photos.jpg`: earlier rdd2022-yolov8n-v3 photo-analysis screenshot. Includes RDD2022 imagery and is explicitly labeled as an earlier recorded example.
- `dashboard.jpg` from `docs/dashboard.jpg`: simulated flight using generated imagery and the baseline OpenCV detector.

The repository's MIT license is preserved in `public/images/demo/SOFTWARE_LICENSE.txt`. It does not override the separate image/dataset licenses.

RDD2022 imagery credit: Arya, Maeda, Ghosh, Toshniwal and Sekimoto, “RDD2022: A multi-national image dataset for automatic Road Damage Detection,” 2022. Licensed under Creative Commons Attribution-ShareAlike 4.0: https://creativecommons.org/licenses/by-sa/4.0/ . See the repository's full dataset credits: https://github.com/marvinmody/M.E.D.I.C/blob/a31b0b8df9e8355b993ee01fc970a0066f9da9c8/docs/datasets.md . The screenshot is copied unchanged; keep the on-page attribution and dataset link when redistributing.

## Map tiles

Interactive tiles: https://tile.openstreetmap.org/{z}/{x}/{y}.png

Attribution: © OpenStreetMap contributors. Policy: https://operations.osmfoundation.org/policies/tiles/

Tiles load only for the visible interactive map and use normal browser caching. No offline tile archives are bundled. If loading fails, the local schematic displays the same synthetic records with interactive markers.
