import { PHOTOS, SITE } from "@/lib/content";
import Photo from "./Photo";

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <span className="mark" data-mark="arc" aria-hidden="true" />
      {SITE.name}
    </a>
  );
}

// nav-mega: one fixed opaque bar on the page's .wrap; "Boards" opens a full-width panel on hover.
export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#boards">Boards <Chev /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">By size</p>
                  <a href="#boards">Uno<span>The board tutorials assume</span></a>
                  <a href="#boards">Nano<span>Fits a breadboard</span></a>
                  <a href="#boards">Mega 2560<span>54 digital pins</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">By need</p>
                  <a href="#compare">Wi-Fi<span>Uno R4 WiFi, Nano ESP32</span></a>
                  <a href="#compare">3.3 V sensors<span>Nano ESP32</span></a>
                  <a href="#compare">All six boards<span>Specs side by side</span></a>
                </div>
                <a className="menu-card span-3 start-10" href="#projects">
                  <div className="panel"><Photo photo={PHOTOS.blink} sizes="302px" /></div>
                  <span className="t-card">First project</span>
                  <span className="t-small muted">Blink an LED on pin 13</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="#compare">Compare</a></div>
          <div className="nav__item"><a className="nav__link" href="#sketch">Sketches</a></div>
          <div className="nav__item"><a className="nav__link" href="#projects">Projects</a></div>
          <div className="nav__item"><a className="nav__link" href="#faq">Questions</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={SITE.mainHref}>{SITE.mainAction}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
