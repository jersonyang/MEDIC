import { ArrowRight, ArrowUpRight, Camera, ClipboardCheck, Plus, ScanLine } from "lucide-react";
import Architecture from "../components/architecture/Architecture";
import { Drone } from "../components/landing/DroneScene";
import SoftwarePreview from "../components/landing/SoftwarePreview";
import { progress } from "../data/progress";
import { project, workflow } from "../data/project";
import { demoInspections } from "../data/demoInspections";
import { asset } from "../lib/inspectionData";

const workflowIcons = [Camera, ScanLine, ClipboardCheck];

export function ProjectPage() {
  return (
    <div id="/project" className="public-wrap inner-page">
      <section className="project-intro" aria-labelledby="project-heading">
        <div>
          <h1 id="project-heading">How MEDIC works</h1>
          <p><strong>{project.fullName}</strong> is a senior design project at {project.university}. Our goal is to help inspectors locate pavement damage from the air.</p>
          <a className="public-link" href="#/demo">See a detection example <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <figure className="aircraft-figure"><Drone /><figcaption>Aircraft concept</figcaption></figure>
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
      <article aria-labelledby="industry-heading">
        <div className="sponsor-feature">
          <div className="sponsor-identity">
            <p className="sponsor-role">Industry sponsor</p>
            <h2 id="industry-heading"><a href="https://www.l3harris.com/"><img src={asset("images/partners/l3harris.svg")} width="336" height="72" alt="L3Harris Technologies" /></a></h2>
            <p>L3Harris selected MEDIC for the Stevens Institute of Technology Senior Design Mentor Program.</p>
          </div>
          <figure className="sponsor-aerial">
            <img src={asset("images/aerial/pulaski-skyway.jpg")} width="1280" height="725" alt="The Pulaski Skyway crossing the Hackensack River in New Jersey." />
            <figcaption><span>Pulaski Skyway, NJ</span><span>NJOGIS · 2020</span></figcaption>
          </figure>
        </div>
        <div className="award-terms">
          <p className="award-funding"><strong>$2,000</strong><span>Approved project funding</span></p>
          <div className="award-mentorship"><h3>Technical mentorship</h3><p>L3Harris plans to pair the team with a mentor for a technical kickoff and design reviews throughout the year.</p></div>
        </div>
      </article>
      <section className="academic-credit" aria-labelledby="academic-heading">
        <p className="sponsor-role">Academic sponsor</p>
        <div><h2 id="academic-heading">Stevens Institute of Technology</h2><a className="public-link" href="https://www.stevens.edu/school-engineering-science/departments/electrical-computer-engineering">Department of Electrical and Computer Engineering <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </section>
    </div>
  );
}
