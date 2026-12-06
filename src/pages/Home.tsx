import { ArrowRight } from "lucide-react";
import { advisors, team } from "../data/team";
import { asset } from "../lib/inspectionData";

export default function Home() {
  return (
    <div className="public-wrap">
      <section id="home" className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title">Road inspection from above.</h1>
          <p>We’re building a drone-based system that flags cracks and potholes for human review.</p>
          <a className="public-button" href="#/demo">Explore the demo <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="people-section" id="team" aria-labelledby="team-heading" tabIndex={-1}>
        <h2 id="team-heading">Meet the team</h2>
        {[
          { title: "Students", people: team.map(member => ({ ...member, role: member.major })) },
          { title: "Faculty advisors", people: advisors },
        ].map(group => (
          <div key={group.title} className="team-group">
            <h3 className={group.title === "Students" ? "sr-only" : "faculty-title"}>{group.title}</h3>
            <ul className="people-list">
              {group.people.map(person => (
                <li key={person.name}>
                  <img src={asset(person.photo)} alt="" width="300" height="285" />
                  <h4>{person.name}</h4>
                  <p>{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
