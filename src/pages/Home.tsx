import { useState } from "react";
import { ArrowRight, Plus, RotateCcw } from "lucide-react";
import { Drone } from "../components/landing/DroneScene";
import { Dialog } from "../components/ui/Primitives";
import { team, type TeamMember } from "../data/team";
import { asset } from "../lib/inspectionData";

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

export default function Home() {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  return (
    <div className="public-wrap">
      <section id="home" className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title">Road inspection<br />from above.</h1>
          <p>We’re building a drone-based system that flags cracks and potholes for human review.</p>
          <a className="public-button" href="#/demo">Explore the demo <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <InspectionAnimation />
      </section>
      <section className="people-section" id="team" aria-labelledby="team-heading" tabIndex={-1}>
        <h2 id="team-heading">Meet the team</h2>
        <ul className="people-list">
          {team.map(person => (
            <li key={person.name}>
              <button type="button" aria-haspopup="dialog" aria-label={`About ${person.name}`}
                onClick={() => setSelected(person)}>
                <span className="person-photo">
                  <img src={asset(person.photo)} alt="" width="300" height="330" />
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
                {selected.work && <a className="public-link" href={selected.work.href}>{selected.work.label} <ArrowRight size={16} aria-hidden="true" /></a>}
              </div>
            </div>
          )}
        </Dialog>
      </section>
    </div>
  );
}
