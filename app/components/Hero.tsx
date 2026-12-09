import Image from "next/image";
import { hero } from "../content";
import { Countdown } from "./Countdown";
import { Icon } from "./Icon";

export function Hero() {
  return (
    <section
      className="hero hero--split"
      data-enter="true"
      aria-labelledby="hero-h"
    >
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-6">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-h">{hero.title}</h1>
            <p className="hero__lead">{hero.lead}</p>
            <div
              className="countdown countdown--hero"
              role="group"
              aria-label="Odliczanie do startu Akademii"
            >
              <p className="countdown__meta">
                <Icon name="calendar" size={15} />
                <span>{hero.meta}</span>
              </p>
              <Countdown target={hero.countdownTarget} />
            </div>
            <div className="btn-row">
              <a className="btn btn--primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="btn btn--secondary" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              sizes="(max-width: 1023px) 100vw, 50vw"
              priority
              style={{ objectPosition: hero.image.position }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
