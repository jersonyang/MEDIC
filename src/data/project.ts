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
    title: "Plan the mission",
    short: "Define the route",
    text: "An operator selects an inspection area and GPS waypoints. The proposed route remains under human supervision.",
    tech: "GPS waypoints · Flight controller",
    input: "Inspection area + operator constraints",
    output: "Planned waypoint route",
  },
  {
    title: "Capture roadway images",
    short: "See the surface",
    text: "The UAV follows the planned route while the camera captures roadway imagery. The operator can take manual control when necessary.",
    tech: "Camera subsystem · Supervised UAV",
    input: "Approved waypoint route",
    output: "Road images + capture timestamps",
  },
  {
    title: "Detect roadway defects",
    short: "Find the details",
    text: "The Python pipeline checks image quality, then uses a trained YOLOv8n model to find potholes and cracks. OpenCV provides a baseline fallback when trained weights are unavailable.",
    tech: "Image quality · YOLOv8n · OpenCV fallback",
    input: "Preprocessed roadway imagery",
    output: "Candidate boxes, classes + confidence",
  },
  {
    title: "Record and evaluate",
    short: "Add the context",
    text: "The software associates detections with timestamps and available position data. Measurements use camera geometry and altitude; missing inputs are flagged for review. Severity thresholds still require validation.",
    tech: "GPS association · Severity rules",
    input: "Detections + position records",
    output: "Geographic inspection records",
  },
  {
    title: "Review inspection results",
    short: "Inform the next step",
    text: "The Python application stores records in SQLite, supports remote synchronization, and provides operator review and report exports. The public website demonstrates review with sample data.",
    tech: "SQLite · Flask dashboard · Reports",
    input: "Stored inspection records",
    output: "Reviewed findings + inspection reports",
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
