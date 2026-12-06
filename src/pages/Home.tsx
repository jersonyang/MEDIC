import { ArrowRight } from "lucide-react";
import { advisors, team } from "../data/team";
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
        <figure className="home-aerial">
          <img src={asset("images/aerial/lincoln-tunnel.jpg")} alt="Roads curve around the New Jersey approach to the Lincoln Tunnel, seen from above." width="1280" height="698" fetchPriority="high" />
          <figcaption><span>Lincoln Tunnel approach, NJ</span><span>NJOGIS · 2020</span></figcaption>
        </figure>
      </section>
      <section className="people-section" id="team" aria-labelledby="team-heading" tabIndex={-1}>
        <h2 id="team-heading">Meet the team</h2>
        <ul className="people-list">
          {team.map(person => (
            <li key={person.name}>
              <img src={asset(person.photo)} alt="" width="300" height="285" />
              <h3>{person.name}</h3>
              <p>{person.major}</p>
            </li>
          ))}
        </ul>
        <div className="faculty-line">
          <h3>Advisors</h3>
          <ul>
            {advisors.map(person => (
              <li key={person.name}>
                <img src={asset(person.photo)} alt="" width="54" height="54" loading="lazy" />
                <div><h4>{person.name}</h4><p>{person.role}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
