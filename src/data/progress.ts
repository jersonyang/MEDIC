// Status descriptions reflect the supplied detection repository, not field certification.
export const progress = [
  {
    title: "Project definition & architecture",
    description: "A connected inspection workflow spanning image capture, detection, location, storage, and human review.",
    status: "Documented",
  },
  {
    title: "Computer vision software",
    description: "YOLOv8n integration, image-quality checks, an OpenCV fallback, and evaluation tools are available in the detection repository.",
    status: "Software prototype",
  },
  {
    title: "Review, storage & reporting",
    description: "The Flask application supports photo inspections, SQLite records, operator review, report exports, and queued remote synchronization.",
    status: "Software prototype",
  },
  {
    title: "Hardware integration",
    description: "Bring the UAV, camera, Raspberry Pi 5, and planned accelerator together. Flight-controller and onboard performance need hardware testing.",
    status: "In development",
  },
  {
    title: "Field testing & validation",
    description: "Collect footage from the team's platform and validate detection, measurements, location estimates, and severity thresholds in operating conditions.",
    status: "Planned",
  },
  {
    title: "Integrated demonstration",
    description: "Demonstrate the end-to-end platform and present measured results, limitations, and next steps.",
    status: "Planned",
  },
];
