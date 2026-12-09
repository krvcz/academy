import Image from "next/image";
import { speakers } from "../content";

export function Speakers() {
  return (
    <section className="section" id="prowadzace" aria-labelledby="speakers-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="speakers-h">{speakers.heading}</h2>
        </div>
        <div className="grid speakers__grid">
          {speakers.items.map((speaker) => (
            <article className="speaker span-6" key={speaker.name}>
              <div className="speaker__photo">
                <Image
                  src={speaker.image.src}
                  alt={speaker.image.alt}
                  width={speaker.image.width}
                  height={speaker.image.height}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 34vw, 302px"
                />
              </div>
              <div className="speaker__text">
                <h3>{speaker.name}</h3>
                <p className="speaker__role">{speaker.role}</p>
                <p>{speaker.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
