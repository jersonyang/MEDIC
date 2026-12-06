import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Cpu,
  Crosshair,
  Database,
  Layers3,
  MapPin,
  Menu,
  Radio,
  Route,
  ScanLine,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import {
  Logo,
  Eyebrow,
  SectionTitle,
  Reveal,
  Dialog,
} from "../components/ui/Primitives";
import { Drone, HeroScene, SurveyMap } from "../components/landing/DroneScene";
import SoftwarePreview from "../components/landing/SoftwarePreview";
import Architecture from "../components/architecture/Architecture";
import { project, workflow } from "../data/project";
import { progress } from "../data/progress";
import { team, advisors } from "../data/team";
import { demoInspections } from "../data/demoInspections";
import { asset, summarize } from "../lib/inspectionData";

const nav = [
  ["Home", "home"],
  ["About", "about"],
  ["Technology", "technology"],
  ["How It Works", "workflow"],
  ["Demo", "detection"],
  ["Team", "team"],
  ["Sponsors", "sponsors"],
];
const tech = [
  {
    title: "Purposeful flight.\nHuman oversight.",
    label: "SEMI-AUTONOMOUS NAVIGATION",
    icon: Route,
    text: "Planned GPS waypoints guide the proposed inspection route. The flight controller manages stabilization and navigation, while an operator supervises the mission and retains manual control.",
    tags: ["GPS waypoints", "Flight controller", "Operator supervision"],
    visual: "route",
  },
  {
    title: "From pixels\nto possible defects.",
    label: "COMPUTER VISION & YOLO",
    icon: ScanLine,
    text: "The Python pipeline checks image quality and runs YOLOv8n to find potholes and cracks. Each candidate carries a confidence score; an OpenCV baseline is available when trained weights are missing.",
    tags: ["Image quality checks", "YOLOv8n", "Human review"],
    visual: "vision",
  },
  {
    title: "Understand the finding.\nEvaluate the severity.",
    label: "DEFECT SEVERITY ASSESSMENT",
    icon: Layers3,
    text: "The software estimates severity from physical measurements when camera and altitude information is available. Missing inputs are flagged for review. Thresholds require field validation; confidence does not measure physical severity.",
    tags: [
      "Defect measurements",
      "Calibration required",
      "Validation required",
    ],
    visual: "severity",
  },
  {
    title: "Every finding\nneeds its context.",
    label: "GPS & GEOLOCATION",
    icon: MapPin,
    text: "Image timestamps are matched with UAV position records. Accurate ground-defect location estimates may also require camera calibration, flight altitude, orientation, and projection geometry.",
    tags: ["Timestamp matching", "UAV position", "Camera geometry"],
    visual: "gps",
  },
  {
    title: "Intelligence,\non board.",
    label: "ONBOARD COMPUTING",
    icon: Cpu,
    text: "The proposed compute platform brings a Raspberry Pi 5, Raspberry Pi AI HAT+, camera subsystem, GPS / flight controller, and local storage together on the aircraft.",
    tags: ["Raspberry Pi 5", "AI HAT+", "Camera subsystem"],
    visual: "compute",
  },
  {
    title: "From a local record\nto a clearer picture.",
    label: "STORAGE & REPORTING",
    icon: Database,
    text: "The Python application stores findings in SQLite, queues remote synchronization, and supports operator review and report exports through a Flask dashboard. Flight-hardware integration is the next step.",
    tags: ["SQLite storage", "Queued synchronization", "Flask dashboard"],
    visual: "storage",
  },
];

function TechVisual({ type }: { type: string }) {
  if (type === "route" || type === "gps")
    return (
      <div className="tech-map">
        <SurveyMap />
        <div className="map-crosshair">
          <Crosshair size={34} />
          <span>
            {type === "gps"
              ? "POSITION + TIME + GEOMETRY"
              : "WAYPOINT ROUTE / CONCEPT"}
          </span>
        </div>
        <div className="map-tag">
          <span className="status-dot" />
          OPERATOR SUPERVISION
        </div>
      </div>
    );
  if (type === "vision")
    return (
      <div className="vision-visual">
        <img
          src={asset("images/roadway-sample.svg")}
          alt="Synthetic roadway used to explain computer vision"
          loading="lazy"
        />
        <div className="vision-target">
          <span>POTHOLE / EXAMPLE</span>
        </div>
        <div className="visual-foot">FRAME → PREPROCESS → INFERENCE</div>
      </div>
    );
  if (type === "severity")
    return (
      <div className="severity-visual">
        <div className="wire-pothole">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              style={{
                width: `${95 - i * 9}%`,
                height: `${58 - i * 5}%`,
                top: `${18 + i * 3}%`,
              }}
            />
          ))}
        </div>
        <div className="severity-scale">
          <span>
            <i className="low" />
            Low
          </span>
          <span>
            <i className="moderate" />
            Moderate
          </span>
          <span>
            <i className="high" />
            High
          </span>
        </div>
        <small>MEASUREMENT → CALIBRATION → ESTIMATE</small>
      </div>
    );
  if (type === "compute")
    return (
      <div className="compute-visual">
        <div className="chip-lines" />
        <div className="compute-chip">
          <Cpu size={42} />
          <strong>Raspberry Pi 5</strong>
          <span>+ AI HAT+</span>
        </div>
        <span className="compute-label a">CAMERA IN</span>
        <span className="compute-label b">LOCAL STORAGE</span>
        <span className="compute-label c">GPS / CONTROLLER</span>
        <span className="compute-label d">PROPOSED HARDWARE</span>
      </div>
    );
  return (
    <div className="storage-visual">
      {[
        { title: "Onboard", sub: "Local inspection records", Icon: Database },
        { title: "Synchronize", sub: "Queued remote transfer", Icon: Radio },
        { title: "Review", sub: "Municipal reporting", Icon: Layers3 },
      ].map(({ title, sub, Icon }, i) => (
        <div key={title}>
          <span className="storage-index">0{i + 1}</span>
          <Icon size={24} />
          <span>
            <strong>{title}</strong>
            <small>{sub}</small>
          </span>
          {i < 2 && <span className="vertical-connector" />}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState(0);
  const demoMetrics = summarize(demoInspections);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <a className="button nav-cta" href="#/dashboard/overview">
            Explore Dashboard
            
          </a>
          <button
            className="icon-button mobile-menu-button"
            aria-label="Open navigation"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <Dialog
        open={menu}
        onClose={() => setMenu(false)}
        title="Navigation"
        className="mobile-nav-dialog"
      >
        <nav aria-label="Mobile navigation">
          {nav.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={() => setMenu(false)}>
              {label}
              
            </a>
          ))}
          <a href="#/dashboard/overview" onClick={() => setMenu(false)}>
            Explore Dashboard
            
          </a>
        </nav>
      </Dialog>
      <main id="main-content">
        <section className="hero" id="home">
          <HeroScene />
          <div className="container hero-content">
            <Reveal>
              <div className="project-badge">
                <span className="status-dot" /> STEVENS SENIOR DESIGN · 2026–2027
              </div>
              <Eyebrow>MONITORING OUR INFRASTRUCTURE</Eyebrow>
              <h1>
                A clearer view.
                <br />
                <span>Safer roads ahead.</span>
              </h1>
              <p>
                We’re building a UAV inspection system that brings computer vision
                to roadway maintenance—helping communities find defects,
                understand their condition, and plan the next repair.
              </p>
              <div className="hero-buttons">
                <a href="#about" className="button primary">
                  Explore the Project
                  
                </a>
                <a href="#detection" className="button secondary">
                  See the Detection Demo
                  
                </a>
              </div>
              <p className="hero-full-name">{project.fullName}</p>
              <a className="hero-sponsor" href="#sponsors">Supported by <strong>L3Harris</strong> and Stevens ECE</a>
            </Reveal>
          </div>
          <div className="hero-bottom container">
            <span>
              <span className="status-dot" />
              IN DEVELOPMENT AT STEVENS
            </span>
            <a href="#about">
              SCROLL TO EXPLORE
              <span className="scroll-line" />
            </a>
            <span>ENGINEERED WITH PURPOSE.</span>
          </div>
        </section>
        <div className="capabilities-strip">
          <div className="container">
            <span>
              ONE CONNECTED
              <br />
              <strong>INSPECTION WORKFLOW</strong>
            </span>
            {[
              { Icon: Waypoints, text: "Supervised navigation" },
              { Icon: ScanLine, text: "AI-assisted detection" },
              { Icon: MapPin, text: "Geographic records" },
              { Icon: Layers3, text: "Actionable reporting" },
            ].map(({ Icon, text }) => (
              <div key={text}>
                <Icon size={21} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <section id="about" className="section container about-section">
          <Reveal>
            <div className="split-heading">
              <SectionTitle
                eyebrow="THE CHALLENGE. A NEW PERSPECTIVE."
                number="01"
                title={
                  <>
                    Roadway Inspections,
                    <br />
                    <span className="muted-heading">Reimagined.</span>
                  </>
                }
              />
              <p>
                Roads connect our communities.
                <br />
                Understanding their condition shouldn’t be the hardest part of
                maintaining them.
              </p>
            </div>
          </Reveal>
          <div className="about-layout">
            <Reveal className="problem-copy">
              <span className="overline">A FAMILIAR CHALLENGE</span>
              <h3>
                More road to cover.
                <br />
                More details to document.
              </h3>
              <p>
                Traditional inspections can mean manual travel, repeated field
                visits, human identification of defects, and time-consuming
                documentation.
              </p>
              <p>
                MEDIC proposes a connected workflow designed to reduce
                inspection effort and support municipal maintenance planning.
              </p>
              <div className="development-note">
                <ShieldCheck size={19} />
                <span>
                  A senior design project in development.
                  <br />
                  <strong>
                    Software prototyping underway. Field validation ahead.
                  </strong>
                </span>
              </div>
            </Reveal>
            <Reveal className="comparison panel">
              <div className="comparison-column">
                <span className="overline">TRADITIONAL INSPECTION</span>
                {[
                  "Travel the inspection route",
                  "Identify defects manually",
                  "Document findings in the field",
                  "Compile reports by hand",
                ].map((text, i) => (
                  <div key={text}>
                    <span className="comparison-number">0{i + 1}</span>
                    {text}
                  </div>
                ))}
              </div>
              <div className="comparison-column proposed">
                <span className="overline">
                  <span className="status-dot" />
                  MEDIC PROPOSED WORKFLOW
                </span>
                {[
                  "Capture roadway imagery by UAV",
                  "Identify candidate defects with AI",
                  "Associate evidence with GPS records",
                  "Review digital inspection reports",
                ].map((text) => (
                  <div key={text}>
                    <Check size={15} />
                    {text}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="workflow" className="section workflow-section">
          <div className="container">
            <Reveal>
              <SectionTitle
                eyebrow="FROM FLIGHT TO INSIGHT"
                number="02"
                title={
                  <>
                    A clear path.
                    <br />
                    <span className="muted-heading">An informed decision.</span>
                  </>
                }
              >
                Five connected stages. One proposed workflow, with a human in
                the loop.
              </SectionTitle>
            </Reveal>
            <div
              className="workflow-tabs"
              role="tablist"
              aria-label="Inspection workflow"
            >
              {workflow.map((stage, i) => (
                <button
                  key={stage.title}
                  role="tab"
                  id={`workflow-tab-${i}`}
                  aria-selected={step === i}
                  aria-controls="workflow-panel"
                  tabIndex={step === i ? 0 : -1}
                  onKeyDown={(e) => {
                    if (
                      ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
                    ) {
                      e.preventDefault();
                      const next =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? 4
                            : (step + (e.key === "ArrowRight" ? 1 : 4)) % 5;
                      setStep(next);
                      document.getElementById(`workflow-tab-${next}`)?.focus();
                    }
                  }}
                  onClick={() => setStep(i)}
                  className={step === i ? "active" : ""}
                >
                  <span>0{i + 1}</span>
                  <strong>{stage.title}</strong>
                  <small>{stage.short}</small>
                </button>
              ))}
            </div>
            <div
              className="workflow-panel"
              id="workflow-panel"
              role="tabpanel"
              aria-labelledby={`workflow-tab-${step}`}
            >
              <div className="workflow-illustration">
                <SurveyMap />
                {step < 2 ? (
                  <Drone className="workflow-drone" />
                ) : (
                  <div className="workflow-stage-icon">
                    {step === 2 ? (
                      <ScanLine size={62} />
                    ) : step === 3 ? (
                      <MapPin size={62} />
                    ) : (
                      <Layers3 size={62} />
                    )}
                  </div>
                )}
                <span className="visual-foot">
                  STAGE 0{step + 1} / PROPOSED WORKFLOW
                </span>
              </div>
              <div className="workflow-copy" key={step}>
                <Eyebrow>STAGE 0{step + 1}</Eyebrow>
                <h3>{workflow[step].title}</h3>
                <p>{workflow[step].text}</p>
                <div className="technology-label">{workflow[step].tech}</div>
                <dl className="input-output">
                  <div>
                    <dt>INPUT</dt>
                    <dd>{workflow[step].input}</dd>
                  </div>
                  <div>
                    <dt>OUTPUT</dt>
                    <dd>{workflow[step].output}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section
          id="technology"
          className="section container technology-section"
        >
          <Reveal>
            <div className="split-heading">
              <SectionTitle
                eyebrow="THE ENGINEERING BEHIND MEDIC"
                number="03"
                title={
                  <>
                    Built to see more.
                    <br />
                    <span className="muted-heading">
                      Designed to connect it.
                    </span>
                  </>
                }
              />
              <p>
                Flight systems, computer vision, and geographic data — brought
                together in one proposed inspection platform.
              </p>
            </div>
          </Reveal>
          <div className="technology-grid">
          {tech.map((t, i) => (
            <Reveal
              key={t.label}
              className={`tech-row ${i % 2 ? "reversed" : ""}`}
            >
              <div className="tech-copy">
                <Eyebrow>{t.label}</Eyebrow>
                <h3>
                  {t.title.split("\n").map((line, j) => (
                    <span key={line}>
                      {j > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </h3>
                <p>{t.text}</p>
                <div className="tech-tags">
                  {t.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="tech-illustration">
                <TechVisual type={t.visual} />
                <span className="technical-number">
                  MEDIC / SUBSYSTEM 0{i + 1}
                </span>
              </div>
            </Reveal>
          ))}
          </div>
        </section>

        <section id="detection" className="section detection-section">
          <div className="container">
            <Reveal>
              <div className="split-heading">
                <SectionTitle
                  eyebrow="A CLOSER LOOK AT COMPUTER VISION"
                  number="04"
                  title={
                    <>
                      See the software.
                      <br />
                      <span className="muted-heading">
                        Explore the details.
                      </span>
                    </>
                  }
                />
                <p>
                  Explore recorded examples from our detection software, then try
                  the interactive illustration to understand detection overlays.
                </p>
              </div>
            </Reveal>
            <SoftwarePreview />
          </div>
        </section>

        <section
          className="section container dashboard-teaser"
          id="dashboard-demo"
        >
          <Reveal className="dashboard-teaser-copy">
            <Eyebrow number="05">THE PROPOSED REVIEW EXPERIENCE</Eyebrow>
            <h2>
              A new perspective.
              <br />
              <span className="muted-heading">All in one place.</span>
            </h2>
            <p>
              Explore how geographic findings, review records, and inspection
              analytics could come together for municipal teams.
            </p>
            <a href="#/dashboard/overview" className="button primary">
              Open Dashboard Demo
              
            </a>
            <span className="fine-print">
              Synthetic demonstration data. No live UAV connection.
            </span>
          </Reveal>
          <a
            className="dashboard-mini panel"
            href="#/dashboard/overview"
            aria-label="Explore the interactive dashboard demo"
          >
            <div className="mini-top">
              <span className="brand-mini">M / MEDIC</span>
              <span className="tag">DEMO MODE</span>
            </div>
            <div className="mini-body">
              <div className="mini-sidebar">
                <div />
                <div />
                <div />
                <div />
              </div>
              <div className="mini-main">
                <span className="overline">INSPECTION OVERVIEW</span>
                <div className="mini-stats">
                  <div>
                    <small>Example defects</small>
                    <strong>{demoMetrics.total}</strong>
                  </div>
                  <div>
                    <small>High severity</small>
                    <strong>{demoMetrics.high}</strong>
                  </div>
                  <div>
                    <small>Reviewed</small>
                    <strong>
                      {
                        demoInspections.filter((r) => r.status === "Reviewed")
                          .length
                      }
                    </strong>
                  </div>
                </div>
                <div className="mini-map">
                  <SurveyMap />
                  {demoInspections.map((record) => (
                    <i
                      key={record.id}
                      style={{
                        left: `${12 + ((record.longitude + 74.035) / .011) * 74}%`,
                        top: `${15 + ((40.750 - record.latitude) / .011) * 65}%`,
                        background: record.severity === "High" ? "#b4233a" : record.severity === "Moderate" ? "#996318" : "#147d59",
                      }}
                    />
                  ))}
                </div>
                <div className="mini-bottom">
                  ILLUSTRATIVE DATA ONLY <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          </a>
        </section>

        <section id="architecture" className="section architecture-section">
          <div className="container">
            <Reveal>
              <SectionTitle
                eyebrow="A CONNECTED SYSTEM"
                number="06"
                title={
                  <>
                    Every layer.
                    <br />
                    <span className="muted-heading">
                      One considered architecture.
                    </span>
                  </>
                }
              >
                Explore the proposed path from camera capture to municipal
                review.
              </SectionTitle>
            </Reveal>
            <Architecture />
          </div>
        </section>

        <section id="progress" className="section container">
          <Reveal>
            <div className="split-heading">
              <SectionTitle
                eyebrow="THE ROAD AHEAD"
                number="07"
                title={
                  <>
                    An ambitious idea.
                    <br />
                    <span className="muted-heading">A considered roadmap.</span>
                  </>
                }
              />
              <p>
                Software capabilities are documented in our detection repository.
                Hardware integration and real-world validation are still ahead.
              </p>
            </div>
          </Reveal>
          <div className="roadmap">
            {progress.map((stage, i) => (
              <Reveal className="roadmap-item" key={stage.title}>
                <span className="roadmap-index">0{i + 1}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
                <span className="roadmap-status">{stage.status}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="team" className="section team-section">
          <div className="container">
            <Reveal>
              <div className="split-heading">
                <SectionTitle
                  eyebrow="STEVENS INSTITUTE OF TECHNOLOGY"
                  number="08"
                  title={
                    <>
                      Meet the Team
                      <br />
                      <span className="muted-heading">Behind MEDIC.</span>
                    </>
                  }
                />
                <p>
                  A senior design project at the intersection of flight, vision,
                  and infrastructure.

                </p>
              </div>
            </Reveal>
            <div className="team-grid">
              {team.map((member) => (
                <Reveal className="team-card" key={member.name}>
                  <div className="team-avatar">
                    <img src={asset(member.photo)} alt={member.name} loading="lazy" width="400" height="400" />
                  </div>
                  <h3>{member.name}</h3>
                  <p>{member.major}</p>
                </Reveal>
              ))}
            </div>
            <div className="advisors-heading"><h3>Faculty guidance</h3><p>Supporting the team from design through validation.</p></div>
            <div className="advisor-grid">
              {advisors.map(advisor => (
                <article className="advisor-card" key={advisor.name}>
                  <img src={asset(advisor.photo)} alt={advisor.name} loading="lazy" width="112" height="112" />
                  <div><span className="overline">{advisor.role}</span><h3>{advisor.name}</h3><p>{advisor.affiliation}<br />Stevens Institute of Technology</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsors" className="section container sponsors-section">
          <SectionTitle eyebrow="OUR SUPPORTERS" title={<>Supported by industry.<br /><span className="muted-heading">Guided by Stevens.</span></>}>
            We’re grateful to the organizations helping bring MEDIC from an idea to a working inspection platform.
          </SectionTitle>
          <div className="sponsor-grid">
            <article className="sponsor-card l3harris-card">
              <span className="overline">INDUSTRY SPONSOR</span>
              <h3 className="sponsor-wordmark">L3Harris<span>Technologies</span></h3>
              <p>Selected for the 2026–2027 Stevens Institute of Technology Senior Design Mentor Program.</p>
              <dl className="sponsor-details"><div><dt>Project funding</dt><dd>$2,000 approved</dd></div><div><dt>Technical mentorship</dt><dd>Mentor pairing planned</dd></div></dl>
              <p className="sponsor-footnote">Planned support includes a technical kickoff and periodic design reviews throughout the academic year.</p>
            </article>
            <article className="sponsor-card ece-card">
              <span className="overline">ACADEMIC SPONSOR</span>
              <h3>Stevens Institute<br />of Technology</h3>
              <strong>Department of Electrical<br />& Computer Engineering</strong>
              <p>Our academic home and project sponsor, supporting a senior design team working across computer engineering and electrical engineering.</p>
            </article>
          </div>
        </section>

        <section className="closing-section container">
          <Eyebrow>LOOKING AHEAD, LOOKING CLOSER.</Eyebrow>
          <h2>
            Better insight.
            <br />
            <span className="muted-heading">
              Starts with a new perspective.
            </span>
          </h2>
          <a href="#/dashboard/overview" className="button primary">
            Explore the MEDIC Demo
            
          </a>
          <span className="closing-coordinate">
            MEDIC / SENIOR DESIGN / STEVENS
          </span>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <Logo />
              <p>{project.fullName}</p>
              <span>
                {project.university}
                <br />
                Senior Design Project · {project.academicYear}
              </span>
            </div>
            <nav aria-label="Footer navigation">
              <a href="#about">The project</a>
              <a href="#technology">Technology</a>
              <a href="#architecture">System architecture</a>
              <a href="#progress">Development progress</a>
              <a href="#team">The team & advisors</a>
              <a href="#sponsors">Sponsors</a>
              <a href={project.detectionRepositoryUrl} target="_blank" rel="noreferrer">Detection software</a>
              <a href="#/dashboard/overview">Dashboard demo</a>
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Website source
                  
                </a>
              )}
            </nav>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} MEDIC. A Stevens senior design
              project.
            </span>
            <span>IN DEVELOPMENT · DEMONSTRATION INTERFACE</span>
            <a href="#home" aria-label="Back to top">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
