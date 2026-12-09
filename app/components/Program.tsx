import { program } from "../content";

export function Program() {
  return (
    <section className="section" id="program" aria-labelledby="program-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="program-h">{program.heading}</h2>
          <p>Dwa webinary i główne szkolenie na żywo, uzupełnione o osiem modułów.</p>
        </div>
        <div className="grid program__grid">
          <div className="span-5">
            <h3 className="program__subhead">{program.scheduleHeading}</h3>
            <ol className="program__schedule">
              {program.schedule.map((entry) => (
                <li key={entry.date}>
                  <span className="program__date">{entry.date}</span>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="span-6 start-7">
            <h3 className="program__subhead">{program.modulesHeading}</h3>
            <ol className="rows rows--numbered">
              {program.modules.map((module, index) => (
                <li key={module}>
                  <span className="rows__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{module}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
