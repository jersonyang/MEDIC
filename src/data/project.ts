export const project = {
  name: "MEDIC",
  fullName: "Monitoring and Early Detection Infrastructure Crafter",
  university: "Stevens Institute of Technology",
  repositoryUrl: "https://github.com/jersonyang/MEDIC",
  detectionRepositoryUrl: "https://github.com/marvinmody/M.E.D.I.C",
  academicYear: "2026–2027",
  diagrams: [] as { title: string; file: string }[], // Store confirmed diagrams in public/diagrams/.
};
export const workflow = [
  {
    title: "Capture the road",
    text: "The proposed aircraft would photograph the pavement along a route supervised by an operator.",
  },
  {
    title: "Flag potential damage",
    text: "Our computer vision software checks each image and marks possible cracks and potholes.",
  },
  {
    title: "Review the findings",
    text: "An inspector can confirm or dismiss each finding and export a report with the available location data.",
  },
];
export const architecture = [
  {
    name: "UAV and Camera",
    detail:
      "A supervised UAV carries the camera and onboard compute. The flight controller handles flight stabilization and waypoint execution; the operator retains manual control.",
  },
  {
    name: "Image Acquisition",
    detail:
      "The camera subsystem captures roadway images with timestamps. Capture settings and flight parameters will require evaluation.",
  },
  {
    name: "Image Preprocessing",
    detail:
      "OpenCV prepares camera frames through resizing and other selected image operations. It is not itself a trained defect classifier.",
  },
  {
    name: "YOLO Detection",
    detail:
      "The Python implementation uses YOLOv8n and predicts bounding boxes, defect classes, and detection confidence. It reports potholes and cracks, with an OpenCV fallback when weights cannot be loaded.",
  },
  {
    name: "Classification and Severity",
    detail:
      "Class labels describe the defect. Measurement rules use camera geometry and altitude to estimate severity; missing information is flagged. Thresholds are proposed and need field validation. Confidence is separate from severity.",
  },
  {
    name: "GPS Association",
    detail:
      "Position and image timestamps are matched. Accurate ground-defect coordinates may require camera calibration, altitude, orientation, and projection geometry.",
  },
  {
    name: "Inspection Record Generation",
    detail:
      "A structured record associates the defect class, proposed severity, image reference, timestamp, and location estimate.",
  },
  {
    name: "Local Storage",
    detail:
      "The Python application implements local SQLite storage and queued synchronization. Onboard operation still requires validation on the flight hardware.",
  },
  {
    name: "Cloud Synchronization",
    detail:
      "The Python application includes queued remote synchronization with checksums and retry handling. No cloud backend is connected to this website; production deployment and field validation remain separate work.",
  },
  {
    name: "Municipal Dashboard",
    detail:
      "The Flask application provides photo analysis, operator review, reports, and geographic exports. This public website has a separate review demo with synthetic data only.",
  },
];
