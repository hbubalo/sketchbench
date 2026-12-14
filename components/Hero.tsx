import { SITE } from "@/lib/content";
import Arrow from "./Arrow";
import HeroTilt from "./HeroTilt";
import { asset } from "@/lib/base";

// Hero `stage`: one cut-out Uno on the putty ground, the word ARDUINO set huge behind it so the
// board sits in front of the type (the depth comes from the layering, not from a 3D render).
// Layers, back to front: the word, the board's contact shadow, the board. Each transform lives on
// its own wrapper (scroll drift, pointer tilt, entrance), so no two animations fight one property.
// Photo: "Arduino-uno-perspective-transparent", Creative Tools, CC BY 2.0 (Wikimedia Commons).
export default function Hero() {
  const src = asset("/assets/img/uno-cutout");
  return (
    <section className="hero hero--stage" data-hero-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero-stage">
          <div className="stage__scene">
            <div className="stage__drift stage__drift--word" aria-hidden="true">
              <span className="stage__word">Arduino</span>
            </div>
            <div className="stage__drift stage__drift--board">
              <HeroTilt>
                <div className="stage__board">
                  <span className="stage__shadow" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${src}-1100.webp`}
                    srcSet={`${src}-640.webp 640w, ${src}-1100.webp 1100w, ${src}-1600.webp 1600w`}
                    sizes="(max-width: 639px) 86vw, (max-width: 1023px) 64vw, 600px"
                    width={1600}
                    height={1373}
                    alt="An Uno R3 board seen at an angle, with its USB socket, power jack and rows of header pins"
                    fetchPriority="high"
                    decoding="async"
                    data-source="stand-in"
                    data-subject="arduino"
                  />
                </div>
              </HeroTilt>
            </div>
          </div>
          <div className="hero__text stage__copy">
            <h1 id="hero-h">Arduino boards for beginners</h1>
            <div className="stage__side">
              <p className="hero__lead">
                Pick a first board, wire a first circuit and upload a first sketch. The Uno has 14 digital
                pins and runs on 5 V, enough for most first projects.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={SITE.mainHref}>{SITE.mainAction}<Arrow /></a>
                <a className="btn btn--secondary" href="#projects">See first projects</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
