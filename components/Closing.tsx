import { SITE } from "@/lib/content";
import Arrow from "./Arrow";
import { Logo } from "./Nav";

// footer.closing: row 1 close-word (dealt), row 2 footer-columns (dealt), one screen.
export default function Closing() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">{SITE.mainAction}</h2>
              <p className="t-lead">Three boards to start with, six compared on one table.</p>
            </div>
            <a className="btn btn--primary" href={SITE.mainHref}>{SITE.mainAction}<Arrow /></a>
          </div>
          <p className="close__word" aria-hidden="true">{SITE.name}</p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo />
              <p className="footer__lede">An independent guide to Arduino boards.</p>
            </div>
            <div className="span-2 footer__col"><h3>Boards</h3><ul><li><a href="#boards">Line-up</a></li><li><a href="#compare">Compare</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Sketches</h3><ul><li><a href="#sketch">Blink</a></li><li><a href="#uses">Inputs and outputs</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Projects</h3><ul><li><a href="#projects">First four</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Questions</h3><ul><li><a href="#faq">Answers</a></li><li><a href="mailto:hello@sketchbench.example">Email us</a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 {SITE.name}. Arduino is a trademark of Arduino SA; this guide is independent.</span>
            <div className="socials" />
            <details className="credits">
              <summary>Photographs via Wikimedia Commons</summary>
              <ul>
                <li>Arduino Uno perspective (transparent), Creative Tools, CC BY 2.0</li>
                <li>Arduino uno dht11, Edwiyanto, CC BY-SA 4.0</li>
                <li>Arduino Nano on table, MegaMegaAndOmega, CC BY-SA 4.0</li>
                <li>Arduino MEGA 2560 R3, front side, Dsimic, CC BY-SA 4.0</li>
                <li>Arduino uno led on, Edwiyanto, CC BY-SA 4.0</li>
                <li>Arduino LED project, Randy (conznl), CC BY 2.0</li>
                <li>Arduino Project, Jtth, CC BY 4.0</li>
                <li>Prototipo robot Arduino 2, Giovanniconlachitarra, CC BY-SA 4.0</li>
                <li>Soldering workbench, Windell Oskay, CC BY 2.0</li>
              </ul>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
