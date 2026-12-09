import { site } from "../content";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="grid">
          <div className="span-4 stack-4">
            <a className="nav__logo" href="#top" aria-label={site.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="footer__logo"
                src="/media/logo-ac-green.png"
                alt="Aesthetic Consulting"
                width={600}
                height={275}
              />
            </a>
            <p className="footer__lede">
              Szkolenia i technologie laserowe dla gabinetów beauty.
            </p>
          </div>
          <div className="span-2 start-7 footer__col">
            <h3>Akademia</h3>
            <ul>
              <li>
                <a href="#o-akademii">O Akademii</a>
              </li>
              <li>
                <a href="#dla-kogo">Dla kogo</a>
              </li>
              <li>
                <a href="#program">Program</a>
              </li>
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>Więcej</h3>
            <ul>
              <li>
                <a href="#prowadzace">Prowadzące</a>
              </li>
              <li>
                <a href="#pakiety">Pakiety</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>Udział</h3>
            <ul>
              <li>
                <a href="#dolacz">Dołącz do Akademii</a>
              </li>
              <li>
                <a href="#dolacz">Dane do przelewu</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>{site.copyright}</span>
          <a href={site.url} rel="noopener noreferrer">
            {site.urlLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
