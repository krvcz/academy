import Image from "next/image";
import { benefits } from "../content";

export function Benefits() {
  return (
    <section className="section" id="korzysci" aria-labelledby="benefits-h">
      <div className="wrap grid">
        <div className="span-6">
          <div className="section-head">
            <h2 id="benefits-h">{benefits.heading}</h2>
          </div>
          <ol className="rows rows--numbered">
            {benefits.items.map((item, index) => (
              <li key={item.title}>
                <span className="rows__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="benefits__item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="frame frame--photo frame--fill span-6 start-7">
          <Image
            className="frame__img"
            src={benefits.image.src}
            alt={benefits.image.alt}
            width={benefits.image.width}
            height={benefits.image.height}
            sizes="(max-width: 1023px) 100vw, 50vw"
            style={{ objectPosition: benefits.image.position }}
          />
        </div>
      </div>
    </section>
  );
}
