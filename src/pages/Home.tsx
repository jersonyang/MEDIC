import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Dialog } from "../components/ui/Primitives";
import { team, type TeamMember } from "../data/team";
import { asset } from "../lib/inspectionData";

export default function Home() {
  return (
    <div className="public-wrap">
      <section id="home" className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title">Road inspection<br />from above.</h1>
          <p>We’re building a drone-based system that flags cracks and potholes for human review.</p>
          <a className="public-button" href="#/demo">Explore the demo <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <iframe
          className="intro-video"
          title="We are MEDIC — Project introduction"
          src="https://www.youtube-nocookie.com/embed/rUDBolXaTe8?playsinline=1"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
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
  );
}
