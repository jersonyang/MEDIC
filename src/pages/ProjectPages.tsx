import { ExternalLink } from "../components/ui/Primitives";
import { useState } from "react";
import { ArrowRight, Camera, ClipboardCheck, Plus, RotateCcw, ScanLine } from "lucide-react";
import Architecture from "../components/architecture/Architecture";
import { Drone } from "../components/landing/DroneScene";
import SoftwarePreview from "../components/landing/SoftwarePreview";
import { progress } from "../data/progress";
import { project, workflow } from "../data/project";
import { demoInspections } from "../data/demoInspections";
import { asset } from "../lib/inspectionData";

const workflowIcons = [Camera, ScanLine, ClipboardCheck];

function InspectionAnimation() {
  const [run, setRun] = useState(0);
  return (
    <div className="inspection-motion">
      <div key={run} className="inspection-scene" role="img"
        aria-label="Concept animation of a drone scanning a road and marking a possible pothole for review.">
        <div className="inspection-road" />
        <div className="inspection-beam" />
        <Drone className="inspection-aircraft" />
        <div className="inspection-finding"><span>Possible pothole</span></div>
      </div>
      <button type="button" aria-label="Replay inspection animation"
        onClick={() => setRun(value => value + 1)}>
        <RotateCcw size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ProjectPage() {
  return (
    <div id="/project" className="public-wrap inner-page">
      <section className="project-intro" aria-labelledby="project-heading">
        <div>
          <h1 id="project-heading">How MEDIC works</h1>
          <p><strong>{project.fullName}</strong> is a senior design project at {project.university}. Our goal is to help inspectors locate pavement damage from the air.</p>
          <a className="public-link" href="#/demo">See a detection example <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <InspectionAnimation />
      </section>
      <section id="workflow" tabIndex={-1} aria-label="Inspection workflow">
        <ol className="workflow-list">
          {workflow.map((stage, index) => {
            const Icon = workflowIcons[index];
            return <li key={stage.title}><Icon size={23} aria-hidden="true" /><h2>{stage.title}</h2><p>{stage.text}</p></li>;
          })}
        </ol>
      </section>
      <div className="project-details">
        <details id="architecture" tabIndex={-1}>
          <summary>System architecture <Plus size={20} aria-hidden="true" /></summary>
          <Architecture />
        </details>
        <details id="progress" tabIndex={-1}>
          <summary>Development status <Plus size={20} aria-hidden="true" /></summary>
          <dl className="progress-lines">
            {progress.map(stage => <div key={stage.title}><dt>{stage.title}</dt><dd>{stage.description}</dd></div>)}
          </dl>
        </details>
      </div>
    </div>
  );
}

export function DemoPage() {
  return (
    <div id="/demo" className="public-wrap inner-page">
      <div className="page-intro demo-intro">
        <div><h1>Inspection demo</h1><p>See the detection software in action, or explore {demoInspections.length} sample findings in the interactive dashboard.</p></div>
        <a className="public-button" href="#/dashboard/overview">Open dashboard <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <SoftwarePreview />
    </div>
  );
}

export function SponsorsPage() {
  return (
    <div id="/sponsors" className="public-wrap inner-page sponsors-page">
      <div className="page-intro sponsors-intro"><h1>Sponsors</h1><span>Academic year {project.academicYear}</span></div>
      <div className="partner-pair">
        <article>
          <p className="partner-type">Industry sponsor</p>
          <ExternalLink className="partner-logo" href="https://www.l3harris.com/">
            <img src={asset("images/partners/l3harris.svg")} alt="L3Harris Technologies" width="270" />
          </ExternalLink>
          <h2>L3Harris Technologies</h2>
          <p>L3Harris approved <strong>$2,000</strong> for MEDIC through the Senior Design Mentor Program and plans to provide technical mentorship and design reviews.</p>
        </article>
        <article>
          <p className="partner-type">Academic sponsor</p>
          <ExternalLink className="partner-logo" href="https://www.stevens.edu/school-engineering-science/departments/electrical-computer-engineering">
            <img src={asset("images/partners/stevens.png")} alt="Stevens Institute of Technology" width="126" />
          </ExternalLink>
          <h2>Stevens Institute of Technology</h2>
          <p>The Department of Electrical and Computer Engineering sponsors MEDIC. Professor Hong Man advises the project, and Professor Kevin Lu teaches the senior design course.</p>
        </article>
      </div>
    </div>
  );
}
