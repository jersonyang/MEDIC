import { useState } from "react";
import { ArrowUpRight, Expand } from "lucide-react";
import { Dialog, ExternalLink } from "../ui/Primitives";
import DetectionPreview from "./DetectionPreview";
import { asset } from "../../lib/inspectionData";
import { project } from "../../data/project";

const examples = {
  photos: {
    label: "Road photos", file: "photos.jpg", title: "Review a road photo",
    text: "The detector outlines possible damage. An operator reviews the image and confirms or dismisses each finding.",
    caption: "Recorded photo analysis using the earlier v3 model. The current software uses YOLOv8n v4.",
    alt: "MEDIC software showing a road photo with outlined cracks and a finding awaiting review.",
    height: 1130,
  },
  flight: {
    label: "Simulated mission", file: "dashboard.jpg", title: "Follow a simulated flight",
    text: "The Python dashboard tracks a simulated route and queues findings for review as generated road images arrive.",
    caption: "Recorded simulation using generated road images and the OpenCV baseline.",
    alt: "MEDIC software showing the simulated Hudson Street mission, a map, and a review queue.",
    height: 1250,
  },
} as const;

type Choice = keyof typeof examples | "illustration";
const choices: { key: Choice; label: string }[] = [
  { key: "photos", label: examples.photos.label },
  { key: "flight", label: examples.flight.label },
  { key: "illustration", label: "Interactive illustration" },
];

export default function SoftwarePreview() {
  const [selected, setSelected] = useState<Choice>("photos");
  const [expanded, setExpanded] = useState(false);
  const example = selected === "illustration" ? null : examples[selected];

  return (
    <section className="demo-examples" aria-label="Detection examples">
      <div className="demo-choices" role="group" aria-label="Choose an example">
        {choices.map(choice => <button key={choice.key} type="button" aria-pressed={selected === choice.key} onClick={() => setSelected(choice.key)}>{choice.label}</button>)}
      </div>
      {example ? (
        <div className="demo-example">
          <figure>
            <button className="demo-enlarge" aria-label={`Enlarge ${example.label.toLowerCase()} screenshot`} onClick={() => setExpanded(true)}>
              <img src={asset(`images/demo/${example.file}`)} alt={example.alt} width="1560" height={example.height} />
              <span><Expand size={15} aria-hidden="true" /> Enlarge</span>
            </button>
            <figcaption>{example.caption}</figcaption>
          </figure>
          <div className="demo-example-copy">
            <h2>{example.title}</h2><p>{example.text}</p>
            <ExternalLink className="public-link" href={project.detectionRepositoryUrl}>Detection software on GitHub <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>
            {selected === "photos" && <p className="photo-attribution">Road imagery by Arya et al., <ExternalLink href={`${project.detectionRepositoryUrl}/blob/main/docs/datasets.md`}>RDD2022</ExternalLink> · <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</ExternalLink></p>}
          </div>
          <Dialog open={expanded} onClose={() => setExpanded(false)} title={`${example.label} — recorded screenshot`} className="software-dialog">
            <img src={asset(`images/demo/${example.file}`)} alt={example.alt} /><p>{example.caption}</p>
          </Dialog>
        </div>
      ) : <DetectionPreview />}
    </section>
  );
}
