import { about } from "../content";

export function About() {
  return (
    <section className="section" id="o-akademii" aria-labelledby="about-h">
      <div className="wrap grid">
        <div className="span-5">
          <div className="section-head">
            <h2 id="about-h">{about.heading}</h2>
            <p>{about.sub}</p>
          </div>
        </div>
        <div className="span-6 start-7 about__body">
          <p className="about__lead">{about.lead}</p>
          <p className="about__text">{about.text}</p>
          <dl className="about__facts">
            {about.facts.map((fact) => (
              <div className="about__fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
