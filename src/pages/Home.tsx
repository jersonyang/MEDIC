import { track } from "@vercel/analytics";
import InspectionSample from "../components/landing/InspectionSample";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Play, Plus } from "lucide-react";
import { Dialog, ExternalLink } from "../components/ui/Primitives";
import { team, type TeamMember } from "../data/team";
import { asset } from "../lib/inspectionData";

export default function Home() {
  const [videoOpen, setVideoOpen] = useState(false);
  const revealed = useRef(false);
  function recordReveal() {
    if (revealed.current) return;
    revealed.current = true;
    if (import.meta.env?.VITE_MEDIC_ANALYTICS === "true") track("Detection revealed");
  }
  function recordMapVisit() {
    if (import.meta.env?.VITE_MEDIC_ANALYTICS === "true") {
      track("Inspection map opened", { afterReveal: revealed.current });
    }
  }
  return (
    <div className="public-wrap">
      <section id="home" className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title">Road inspection<br />from above.</h1>
          <p>We’re building a drone-based system that flags cracks and potholes for human review.</p>
          <div className="home-actions">
            <a className="public-button" href="#/dashboard/map" onClick={recordMapVisit}>
              Explore the inspection map <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button type="button" className="intro-trigger" aria-haspopup="dialog" onClick={() => setVideoOpen(true)}>
              <Play size={15} aria-hidden="true" /> Watch the team intro
            </button>
          </div>
        </div>
        <InspectionSample onReveal={recordReveal} />
        <Dialog className="intro-dialog" title="We are MEDIC" open={videoOpen} onClose={() => setVideoOpen(false)}>
          {videoOpen && <iframe className="intro-video" title="We are MEDIC — Project introduction"
            src="https://www.youtube-nocookie.com/embed/rUDBolXaTe8?playsinline=1"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />}
        </Dialog>
      </section>
      <Team />
    </div>
  );
}

export function Team({ standalone = false }: { standalone?: boolean }) {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  return (
    <section className={standalone ? "public-wrap team-page" : "people-section"} id="team" aria-labelledby="team-heading" tabIndex={-1}>
      {standalone ? (
        <div className="team-intro">
          <h1 id="team-heading">Meet the team</h1>
          <p>Six engineering students and two faculty members at Stevens Institute of Technology.</p>
        </div>
      ) : <h2 id="team-heading">Meet the team</h2>}
      <ul className="people-list">
        {team.map(person => (
          <li key={person.name}>
            <button type="button" aria-haspopup="dialog" aria-label={`About ${person.name}`}
              onClick={() => setSelected(person)}>
              <span className="person-photo">
                <img src={asset(person.photo)} alt="" width="300" height="330" style={{ transform: person.portraitScale ? `scale(${person.portraitScale})` : undefined }} />
                <Plus aria-hidden="true" size={22} />
              </span>
              <span className="person-name">{person.name.replace(/^Professor /, "Prof. ")}</span>
              <span className="person-role">{person.role}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog className="person-dialog" title={selected?.name ?? "Team profile"}
        open={selected !== null} onClose={() => setSelected(null)}>
        {selected && (
          <div className="person-bio">
            <img src={asset(selected.photo)} alt="" />
            <div>
              <h3>{selected.role}</h3>
              {selected.major && <span className="person-role">{selected.major}</span>}
              <p>{selected.bio}</p>
              <div className="person-links">
                {selected.linkedin && <ExternalLink className="public-link" href={selected.linkedin}>
                  View LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                </ExternalLink>}
                {selected.work && <ExternalLink className="public-link" href={selected.work.href}>
                  {selected.work.label} <ArrowUpRight size={15} aria-hidden="true" />
                </ExternalLink>}
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
