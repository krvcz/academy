import { packages } from "../content";
import { Icon } from "./Icon";

export function Packages() {
  return (
    <section className="section" id="pakiety" aria-labelledby="packages-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="packages-h">{packages.heading}</h2>
          <p>{packages.sub}</p>
        </div>
        <div className="pkg-grid">
          {packages.items.map((item) => (
            <article className="card pkg" key={item.id}>
              <h3 className="pkg__name">{item.name}</h3>
              <p className="pkg__tagline">{item.tagline}</p>
              <ul className="pkg__list">
                {packages.features.map((feature) => {
                  const included = feature.value[item.id];
                  return (
                    <li
                      className="pkg__row"
                      data-on={included ? "true" : "false"}
                      key={feature.label}
                    >
                      <span className="pkg__mark" aria-hidden="true">
                        {included ? (
                          <Icon name="check" size={14} strokeWidth={2.2} />
                        ) : (
                          "–"
                        )}
                      </span>
                      <span>
                        <span className="visually-hidden">
                          {included ? "W pakiecie: " : "Nie ma w pakiecie: "}
                        </span>
                        {feature.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="pkg__foot">
                <p className="pkg__price">
                  <span className="pkg__price-now">{item.price}</span>
                  <span className="pkg__price-was">
                    <span className="visually-hidden">przecena z </span>
                    <s>{item.priceBefore}</s>
                  </span>
                </p>
                <a className="btn btn--primary pkg__cta" href="#dolacz">
                  Wybierz {item.name}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="pkg__note">{packages.note}</p>
      </div>
    </section>
  );
}
