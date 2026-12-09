import { audience } from "../content";
import { Icon } from "./Icon";

export function Audience() {
  return (
    <section className="section" id="dla-kogo" aria-labelledby="audience-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="audience-h">{audience.heading}</h2>
        </div>
        <ul className="grid audience__grid">
          {audience.items.map((item) => (
            <li className="span-4 audience__item" key={item.title}>
              <span className="audience__icon" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
