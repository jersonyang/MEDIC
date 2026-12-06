import { useState } from "react";
import { Expand, ScanLine } from "lucide-react";
import { Dialog } from "../ui/Primitives";
import DetectionPreview from "./DetectionPreview";
import { asset } from "../../lib/inspectionData";
import { project } from "../../data/project";

const views = [
  { id: "photos", label: "Road photo analysis", file: "photos.jpg", title: "From road photos to reviewable findings.",
    text: "The Python application analyzes photos, outlines candidate defects, and lets an operator confirm or dismiss each finding. Without altitude, physical size and severity remain uncertain.",
    alt: "Recorded MEDIC application showing a road photo from RDD2022, crack outlines, and a finding awaiting human review",
    caption: "Recorded repository example using the earlier rdd2022-yolov8n-v3 model. The current repository documents medic-yolov8n-v4. This image is a screenshot, not live inference.",
  },
  { id: "flight", label: "Simulated mission", file: "dashboard.jpg", title: "Follow a simulated inspection mission.",
    text: "The software demo combines generated road images with a simulated route, processing counts, mapped findings, and an operator review list. It exercises the pipeline before field testing.",
    alt: "Recorded MEDIC application with a simulated Hudson Street mission, processing chart, map, and synthetic crack finding",
    caption: "Recorded simulation using generated imagery and the OpenCV baseline. Coordinates and detections shown here are demonstration data, not verified roadway conditions.",
  },
] as const;

export default function SoftwarePreview() {
  const [selected, setSelected] = useState("photos");
  const [expanded, setExpanded] = useState(false);
  const view = views.find(v => v.id === selected) || views[0];
  return (
    <div className="software-preview">
      <div className="preview-choices" role="group" aria-label="Choose a detection preview">
        {views.map(v => <button key={v.id} className={selected === v.id ? "active" : ""} aria-pressed={selected === v.id} onClick={() => setSelected(v.id)}>{v.label}</button>)}
        <button className={selected === "illustration" ? "active" : ""} aria-pressed={selected === "illustration"} onClick={() => setSelected("illustration")}>Interactive illustration</button>
      </div>
      {selected === "illustration" ? <DetectionPreview /> : (
        <div className="software-layout">
          <div className="software-copy">
            <span className="overline"><ScanLine size={17} /> RECORDED SOFTWARE PREVIEW</span>
            <h3>{view.title}</h3>
            <p>{view.text}</p>
            <div className="model-summary">
              <div><span>Detection</span><strong>YOLOv8n + OpenCV fallback</strong></div>
              <div><span>Reported categories</span><strong>Pothole & pavement crack</strong></div>
              <div><span>Review</span><strong>Human confirmation</strong></div>
            </div>
            <a className="button secondary" href={project.detectionRepositoryUrl} target="_blank" rel="noreferrer">Explore the detection software</a>
          </div>
          <figure className="software-figure">
            <button className="software-image-button" onClick={() => setExpanded(true)} aria-label={`Enlarge ${view.label.toLowerCase()} screenshot`}>
              <img src={asset(`images/demo/${view.file}`)} alt={view.alt} loading="lazy" width="1560" height={view.id === "photos" ? "1130" : "1250"} />
              <span><Expand size={16} /> Enlarge preview</span>
            </button>
            <figcaption>{view.caption}</figcaption>
          </figure>
        </div>
      )}
      <div className="software-note">
        <p>The public dashboard uses sample data. Running the Python detector requires the separate application and trained weights; hardware integration and field validation remain in development.</p>
        <p className="asset-credit">Road imagery in the recorded photo preview: RDD2022, Arya et al., <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. <a href={`${project.detectionRepositoryUrl}/blob/main/docs/datasets.md`} target="_blank" rel="noreferrer">Dataset credits</a>.</p>
      </div>
      <Dialog open={expanded} onClose={() => setExpanded(false)} title={`${view.label} — recorded screenshot`} className="software-dialog">
        <img src={asset(`images/demo/${view.file}`)} alt={view.alt} />
        <p>{view.caption}</p>
      </Dialog>
    </div>
  );
}
