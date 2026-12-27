import { useState } from "react";
import { ScanLine } from "lucide-react";
import { ExternalLink } from "../ui/Primitives";
import { asset } from "../../lib/inspectionData";

export default function InspectionSample({ onReveal }: { onReveal: () => void }) {
  const [visible, setVisible] = useState(false);
  function toggle() {
    if (!visible) onReveal();
    setVisible(!visible);
  }
  return (
    <figure className="inspection-sample">
      <div className="sample-frame" id="sample-road-photo">
        <img src={asset("images/demo/pothole.webp")} width="960" height="640"
          alt="A shallow pothole in asphalt, surrounded by white repair markings." />
        {visible && <svg className="sample-outline" viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path pathLength="1" d="M144 272 Q176 249 223 240 L315 221 429 216 525 220 596 217 669 235 733 257 779 283 790 322 761 363 688 387 614 401 512 408 416 415 338 410 256 390 183 367 151 339 135 305Z" />
        </svg>}
        <span className="sample-caption">Sample inspection</span>
      </div>
      <div className="sample-toolbar">
        <div role="status" className="sample-status">
          <strong>{visible ? "Possible pothole" : "Road photograph"}</strong>
          <span>{visible ? "Illustrative finding · Awaiting review" : "Compare the photo and the overlay"}</span>
        </div>
        <button className="sample-toggle" type="button" onClick={toggle} aria-controls="sample-road-photo">
          <ScanLine size={17} aria-hidden="true" /> {visible ? "Hide detection" : "Show detection"}
        </button>
      </div>
      <figcaption>Photo by <ExternalLink href="https://commons.wikimedia.org/wiki/File:Marked_Pothole.jpg">Crispin Cooper</ExternalLink> · <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</ExternalLink></figcaption>
    </figure>
  );
}
